const STATES={ME:'Maine',NH:'New Hampshire',VT:'Vermont',MA:'Massachusetts',RI:'Rhode Island',CT:'Connecticut',NY:'New York',NJ:'New Jersey',PA:'Pennsylvania',DE:'Delaware',MD:'Maryland',VA:'Virginia',NC:'North Carolina',SC:'South Carolina',GA:'Georgia',FL:'Florida',DC:'Washington, D.C.'};
const RAW=[
['AMCC','PA','Carlow University|La Roche University|Mount Aloysius College|Penn State Altoona|Penn State Behrend|University of Pittsburgh at Bradford|University of Pittsburgh at Greensburg'],
['AMCC','NY','Hilbert College'],
['Atlantic East','NJ','Centenary University|Saint Elizabeth University'],['Atlantic East','NY','Pratt Institute'],['Atlantic East','PA','Gwynedd Mercy University|Immaculata University'],['Atlantic East','VA','Marymount University'],
['Centennial','PA','Dickinson College|Franklin & Marshall College|Gettysburg College|Haverford College|Muhlenberg College|Swarthmore College|Ursinus College'],['Centennial','MD','Johns Hopkins University|McDaniel College|Washington College'],
['CUNYAC','NY','Baruch College|Brooklyn College|City College of New York|Hunter College|John Jay College|Lehman College|Medgar Evers College|York College (NY)'],
['Coast-to-Coast','VA','Christopher Newport University|University of Mary Washington'],['Coast-to-Coast','MD','Salisbury University'],['Coast-to-Coast','NC','Johnson & Wales University (Charlotte)|Warren Wilson College'],
['Collegiate Conference of the South','GA','Covenant College|LaGrange College|Piedmont University'],
['Conference of New England','MA','Curry College|Endicott College|Gordon College|Nichols College|Suffolk University|Wentworth Institute of Technology|Western New England University'],['Conference of New England','CT','University of Hartford'],['Conference of New England','RI','Johnson & Wales University (Providence)|Roger Williams University'],['Conference of New England','ME','University of New England'],
['Empire 8','NY','Alfred University|Elmira College|Hartwick College|Houghton University|Keuka College|Nazareth University|Russell Sage College|St. John Fisher University|SUNY Brockport|SUNY Geneseo|SUNY Polytechnic Institute|Utica University'],
['GNAC','CT','Albertus Magnus College|Mitchell College|University of Saint Joseph'],['GNAC','NH','Colby-Sawyer College|New England College|Rivier University'],['GNAC','MA','Elms College|Dean College|Emmanuel College|Lasell University|Regis College'],['GNAC','VT','Norwich University'],['GNAC','ME','Saint Joseph’s College of Maine'],
['Landmark','DC','Catholic University of America'],['Landmark','NJ','Drew University'],['Landmark','MD','Goucher College'],['Landmark','PA','Elizabethtown College|Juniata College|Lycoming College|Moravian University|University of Scranton|Susquehanna University|Wilkes University'],
['Liberty League','NY','Bard College|Clarkson University|Hobart College|Ithaca College|Rensselaer Polytechnic Institute|Skidmore College|St. Lawrence University|Union College|Vassar College'],
['Little East','CT','Eastern Connecticut State University|Western Connecticut State University'],['Little East','NH','Keene State College|Plymouth State University'],['Little East','MA','UMass Boston|UMass Dartmouth'],['Little East','RI','Rhode Island College'],['Little East','ME','University of Southern Maine'],
['MAC Commonwealth','PA','Albright College|Alvernia University|Eastern University|Messiah University|Neumann University|Widener University|York College of Pennsylvania'],['MAC Commonwealth','MD','Hood College|Stevenson University'],
['MAC Freedom','PA','Arcadia University|Delaware Valley University|DeSales University|King’s College|Lebanon Valley College|Marywood University|Misericordia University'],['MAC Freedom','NJ','Fairleigh Dickinson University (Florham)|Stevens Institute of Technology'],
['MASCAC','MA','Anna Maria College|Bridgewater State University|Fitchburg State University|Framingham State University|Massachusetts College of Liberal Arts|Massachusetts Maritime Academy|Salem State University|Westfield State University|Worcester State University'],
['NESCAC','MA','Amherst College|Tufts University|Williams College'],['NESCAC','ME','Bates College|Bowdoin College|Colby College'],['NESCAC','CT','Connecticut College|Trinity College|Wesleyan University'],['NESCAC','NY','Hamilton College'],['NESCAC','VT','Middlebury College'],
['NEWMAC','MA','Babson College|Clark University|Emerson College|Massachusetts Institute of Technology|Springfield College|Wheaton College (MA)|Worcester Polytechnic Institute'],['NEWMAC','RI','Salve Regina University'],
['NJAC','NJ','The College of New Jersey|Kean University|Montclair State University|Ramapo College|Rowan University|Rutgers University–Camden|Rutgers University–Newark|Stockton University|William Paterson University'],['NJAC','NY','SUNY New Paltz'],
['North Atlantic','ME','Husson University|University of Maine at Farmington|University of Maine at Presque Isle|Maine Maritime Academy|Thomas College'],['North Atlantic','MA','Lesley University'],
['ODAC','VA','Averett University|Bridgewater College|Eastern Mennonite University|University of Lynchburg|Randolph College|Randolph-Macon College|Roanoke College|Shenandoah University|Virginia Wesleyan University|Washington and Lee University'],['ODAC','NC','Guilford College'],
['Presidents’ Athletic','PA','Allegheny College|Chatham University|Geneva College|Grove City College|Saint Vincent College|Thiel College|Washington & Jefferson College|Westminster College (PA)'],
['Skyline','NY','Farmingdale State College|Manhattanville University|Mount Saint Mary College|University of Mount Saint Vincent|Sarah Lawrence College|St. Joseph’s University (Brooklyn)|St. Joseph’s University (Long Island)|SUNY Maritime College|SUNY Old Westbury|SUNY Purchase|United States Merchant Marine Academy|Yeshiva University'],
['Southern Athletic Association','GA','Berry College|Oglethorpe University'],
['SUNYAC','NY','Alfred State College|Buffalo State University|SUNY Canton|SUNY Cobleskill|SUNY Cortland|SUNY Delhi|SUNY Fredonia|SUNY Morrisville|SUNY Oneonta|SUNY Oswego|SUNY Plattsburgh|SUNY Potsdam'],
['United East','PA','Cairn University|Keystone College|Lancaster Bible College|Penn State Abington|Penn State Berks|Penn State Brandywine|Penn State Harrisburg|Pennsylvania College of Technology|Rosemont College|University of Valley Forge|Wilson College'],['United East','DC','Gallaudet University'],['United East','MD','Notre Dame of Maryland University|St. Mary’s College of Maryland'],
['UAA','MA','Brandeis University'],['UAA','PA','Carnegie Mellon University'],['UAA','GA','Emory University'],['UAA','NY','New York University|University of Rochester'],
['USA South','NC','Brevard College|Greensboro College|Methodist University|North Carolina Wesleyan University|Pfeiffer University|William Peace University'],['USA South','VA','Mary Baldwin University|Southern Virginia University']
];
const SCHOOL_SOURCE='https://www.yourfuturepathway.com/colleges';
const BASE_SCHOOLS=RAW.flatMap(([conference,state,names])=>names.split('|').map(name=>({id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),name,state,conference,source:SCHOOL_SOURCE}))).sort((a,b)=>a.name.localeCompare(b.name));
const contactData=[
['Middlebury College','Alex Elias','Head coach','aelias@middlebury.edu','https://athletics.middlebury.edu/sports/msoc/coaches'],
['Middlebury College','Tim Peng','Assistant coach','tp@middlebury.edu','https://athletics.middlebury.edu/sports/msoc/coaches'],
['Middlebury College','Ben Potter','Assistant coach','bpotter@middlebury.edu','https://athletics.middlebury.edu/sports/msoc/coaches'],
['Middlebury College','Leland Gazo','Assistant coach','lagazo@middlebury.edu','https://athletics.middlebury.edu/sports/msoc/coaches'],
['SUNY Cortland','Steve Axtell','Head coach','steven.axtell@cortland.edu','https://www.cortlandreddragons.com/sports/mens-soccer/roster/coaches/steve-axtell/2102'],
['SUNY Brockport','Gary LaPietra','Head coach','glapietr@brockport.edu','https://gobrockport.com/staff-directory/gary-lapietra/57'],
['Ithaca College','Gabe Kuhn','Head coach','gkuhn@ithaca.edu','https://athletics.ithaca.edu/sports/mens-soccer/roster/coaches/gabe-kuhn/4194'],
['Hamilton College','Brendan Ujvary','Head coach','msoccer@hamilton.edu','https://athletics.hamilton.edu/staff-directory/brendan-ujvary/47'],
['University of Rochester','Sean Streb','Assistant coach','sstreb3@ur.rochester.edu','https://uofrathletics.com/staff-directory/sean-streb/348'],
['University of Rochester','Andrew Crawford','Assistant coach','acrawf10@sports.rochester.edu','https://uofrathletics.com/staff-directory/andrew-crawford/405'],
['Babson College','Jon Anderson','Head coach','andersonj@babson.edu','https://babsonathletics.com/staff-directory/jon-anderson-75/274'],
['Salisbury University','Zack MacDougall','Head coach','zwmacdougall@salisbury.edu','https://suseagulls.com/sports/mens-soccer/coaches'],
['Massachusetts Institute of Technology','Andrew Storton','Head coach','astorton@mit.edu','https://mitathletics.com/staff-directory/andrew-storton/664'],
['Washington and Lee University','Lumumba Shabazz','Head coach','lshabazz@wlu.edu','https://generalssports.com/sports/mens-soccer/coaches'],
['Washington and Lee University','Josh Gildea','Assistant coach','jgildea@wlu.edu','https://generalssports.com/sports/mens-soccer/coaches'],
['Williams College','Bill Schmid','Assistant coach','WilliamsMensSoccer@gmail.com','https://ephsports.williams.edu/staff-directory/bill-schmid/356'],
['Johns Hopkins University','Craig Appleby','Head coach','hopkinsmenssoccer@jhu.edu','https://hopkinssports.com/staff-directory/craig-appleby/84'],
['Tufts University','Kyle Dezotell','Head coach','menssoccer@tufts.edu','https://gotuftsjumbos.com/sports/mens-soccer/roster/coaches/kyle-dezotell/1179'],
['Tufts University','Adam Batista','Associate head coach','menssoccer@tufts.edu','https://gotuftsjumbos.com/staff-directory/adam-batista/420']
];
contactData.push(
['Colby College','Sean Elvert','Head coach','selvert@colby.edu','https://colbyathletics.com/sports/mens-soccer/coaches?path=general'],
['Colby College','Ben Manoogian','Assistant coach','bmanoogi@colby.edu','https://colbyathletics.com/sports/mens-soccer/coaches?path=general'],
['Colby College','Yuri Nascimento','Goalkeeper coach','ynascime@colby.edu','https://colbyathletics.com/sports/mens-soccer/coaches?path=general'],
['Emory University','Cory Greiner','Head coach','cgreine@emory.edu','https://emoryathletics.com/staff-directory/cory-greiner/41'],
['Emory University','Clayton Schmitt','Associate head coach','ceschmi@emory.edu','https://emoryathletics.com/sports/mens-soccer/roster/coaches/clayton-schmitt/42'],
['Emory University','Tyler Sherman','Assistant coach','tssherm@emory.edu','https://emoryathletics.com/staff-directory/athletics-department/flocollege.com/www.facebook.com/EmoryWSoccer/']
);
const BASE_CONTACTS=contactData.map(([school,name,role,email,source],i)=>({id:'seed-'+i,school:BASE_SCHOOLS.find(s=>s.name===school).id,name,role,email,source,verified:'2026-12-28'}));
