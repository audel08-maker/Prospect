import React, { useEffect, useState, useRef } from 'react';
import { ActivityIndicator, Alert, Linking, StatusBar, StyleSheet, Text, View, Pressable } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import webContent from './web-content';

const STORAGE_KEY = 'prospect/recruiting/v1';
const BASE_URL = 'https://prospect.local/';
const MAX_PAYLOAD = 10 * 1024 * 1024;

function Workspace() {
  const [html, setHtml] = useState(null);
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);
  const writes = useRef(Promise.resolve());

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        const literal = JSON.stringify(saved).replace(/</g, '\\u003c');
        if (alive) {
          setHtml(webContent.replace('/*PROSPECT_INITIAL_STATE*/null', () => literal));
          setError('');
        }
      } catch {
        if (alive) setError('Your saved workspace could not be opened. Try again.');
      }
    })();
    return () => { alive = false; };
  }, [attempt]);

  async function openExternal(url) {
    if (typeof url !== 'string' || !/^https?:\/\//i.test(url)) return;
    try { await Linking.openURL(url); }
    catch { Alert.alert('Could not open link', 'Open Gmail or the linked website manually.'); }
  }

  async function handleMessage(event) {
    try {
      const raw = event.nativeEvent.data;
      if (typeof raw !== 'string' || raw.length > MAX_PAYLOAD) {
        throw new Error('This workspace is too large to save or export.');
      }
      const msg = JSON.parse(raw);
      if (msg.type === 'persist') {
        if (typeof msg.value !== 'string') return;
        // Keep writes in arrival order even if multiple edits happen quickly.
        writes.current = writes.current.catch(() => {}).then(() => AsyncStorage.setItem(STORAGE_KEY, msg.value));
        await writes.current;
      } else if (msg.type === 'external') {
        await openExternal(msg.url);
      } else if (msg.type === 'download') {
        const name = String(msg.name);
        if (!/^[a-zA-Z0-9_-]+\.(csv|json)$/.test(name) || typeof msg.content !== 'string') return;
        if (!(await Sharing.isAvailableAsync())) throw new Error('File sharing is unavailable on this device.');
        const file = new File(Paths.cache, name);
        if (file.exists) file.delete();
        file.create();
        file.write(msg.content);
        await Sharing.shareAsync(file.uri, {
          mimeType: name.endsWith('.json') ? 'application/json' : 'text/csv',
          dialogTitle: 'Export from Prospect'
        });
      }
    } catch (e) {
      Alert.alert('Prospect', e?.message || 'Something went wrong. Export a backup to protect your data.');
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#112544" />
      {error ? (
        <View style={styles.loading}>
          <Text style={styles.title}>Prospect</Text>
          <Text style={styles.message}>{error}</Text>
          <Pressable onPress={() => { setError(''); setAttempt(x => x+1); }} style={styles.retry}>
            <Text style={{color:'white',fontWeight:'700'}}>Try again</Text>
          </Pressable>
        </View>
      ) : html === null ? (
        <View style={styles.loading}><ActivityIndicator color="#2563eb" size="large" /><Text style={styles.title}>Prospect</Text></View>
      ) : (
        <WebView
          style={styles.web}
          source={{ html, baseUrl: BASE_URL }}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          onMessage={handleMessage}
          onShouldStartLoadWithRequest={request => {
            const url = request.url || '';
            if (url === 'about:blank' || url === BASE_URL || url === BASE_URL.slice(0,-1) || url.startsWith('data:text/html')) return true;
            if (/^https?:\/\//i.test(url)) void openExternal(url);
            return false;
          }}
          onOpenWindow={({nativeEvent}) => { void openExternal(nativeEvent.targetUrl); }}
          setSupportMultipleWindows={false}
          allowsBackForwardNavigationGestures={false}
          onError={() => { setHtml(null); setError('Prospect could not load. Try again.'); }}
          onContentProcessDidTerminate={() => { setHtml(null); setError('Prospect needs to reload. Your saved edits will be restored.'); }}
        />
      )}
    </SafeAreaView>
  );
}

export default function App() {
  return <SafeAreaProvider><Workspace /></SafeAreaProvider>;
}
const styles = StyleSheet.create({
  safe: {flex:1,backgroundColor:'#112544'},
  web: {flex:1,backgroundColor:'#f4f7fc'},
  loading: {flex:1,backgroundColor:'#f4f7fc',alignItems:'center',justifyContent:'center',padding:24,gap:16},
  title: {fontSize:27,fontWeight:'800',color:'#112544'},
  message: {textAlign:'center',color:'#334155'},
  retry: {borderRadius:10,paddingHorizontal:20,paddingVertical:12,backgroundColor:'#2563eb'}
});
