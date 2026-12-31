import './styles.css';
const api = {
  async post(path: string, payload: unknown) {
    const response = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data?.error || 'Die Anfrage ist fehlgeschlagen.');
    return { data };
  },
};

type Product = {
  id:string; name:string; category:string; description:string; image:string;
  imageFile:string; price:number; tags:string[]; inquiryOnly:boolean;
};
const commonsPaths:Record<string,string>={
 '3D printed Menger Sponge CUBtEZ.jpg':'1/11',
 '3D Printed Robot.jpg':'2/24',
 '3D printed robotic gripper.jpg':'9/9f',
 '3D printed adaptor backside.jpg':'2/23',
 '3D printed 2x6 test tube rack.jpg':'4/42',
 '3D printed chair.jpg':'3/34',
 '3D printed cartoon rabbit.JPG':'a/ad',
 'Wikipedia Globe translucent 3D printed black background.jpg':'9/9e',
 '3DPrinted Objects.jpg':'b/bb',
 '3D Printed Object.jpg':'9/9c',
 '3D PRINTED MONKEY CUP.jpg':'6/67',
 'Robot educativo 5.jpg':'8/8c',
 '3D PRINTED LION FACE.jpg':'f/fb',
 '3d Printed Dog.jpg':'9/9d',
 'How to Assembled 3D puzzle.jpg':'9/9f',
 'Fidget Cube 3.jpg':'2/29',
 'Fidget cube.jpg':'2/25',
 'FidgetSpinner1.jpg':'6/66',
 '3D PRINTED CAT.jpg':'f/f1',
 '3d printed Piggy..webp':'5/5e',
 'Print in place Fidget Cube.jpg':'c/c7',
 'Fidget_Cube_--.jpg':'4/4e',
 'Uni-Spinner.jpg':'5/51',
 'ToySpinner.jpg':'a/a1',
 'Fidget Spinner.jpg':'7/79',
 'Geometric fidget toys 17.jpg':'3/3a',
 'Pink 3D Printed Stella Octangula.jpg':'c/cb',
 'Fidget_Toys_1.jpg':'a/ac',
 'Fidget_cute_antsy_labs.jpg':'4/41',
 '"Little Bomb" by MCZHI.jpg':'5/56',
 'Printed red bear.jpg':'5/57',
 'CreativeTools.se - PackshotCreator - 3D printed dragon model.jpg':'7/7f',
 'Dragon print.jpg':'3/32',
 'Dragon print 2.jpg':'0/01',
 'Dragon print 3.jpg':'4/46',
 '3D Printed Vase.jpg':'0/04',
 '3D_PRINTED_VASE.jpg':'f/f6',
 '3D_printed_flower_pots.jpg':'4/49',
 'Orange 3D-printed vase with wilted flower.jpg':'2/2c',
 'Flores 3D 02.jpg':'f/f0'
};
const internetPhotos:Record<string,string>={
 '3D printed Menger Sponge CUBtEZ.jpg':'https://files.cults3d.com/uploaders/4160854/illustration-file/d6adc4cc-b81b-4579-817b-a5b551942a5c/2855e1870c70c9e57b537a5951fb8826_display_large.jpg',
 '3D Printed Robot.jpg':'https://makerworld.bblmw.com/makerworld/model/USf412f759f4fe5a/design/2025-03-14_c757dd525cc38.jpg?x-oss-process=image%2Fresize%2Cw_1000%2Fformat%2Cwebp',
 '3D printed robotic gripper.jpg':'https://www.botnroll.com/4816-large_default/garra-bot-n-roll-v2-c-servo-.jpg',
 '3D printed adaptor backside.jpg':'https://nodebb-test.s3.amazonaws.com/uploads/21/Dyson%20%283%29.jpg-852e711e-cb47-4202-baf6-c1afb2c8ac8d',
 '3D printed 2x6 test tube rack.jpg':'https://np.nexprint.com/images/20c6584d07b6e6601c829824011a51c76e5207015d9d21796daa7ad83038cf5a-1776701876771-2db0bc8b628fd3ae99277ed774834da30c099e4e4435ec75b436940bf43f01de.png',
 '3D printed cartoon rabbit.JPG':'https://i.etsystatic.com/60845834/r/il/21dfc6/7086343080/il_570xN.7086343080_189v.jpg',
 '3DPrinted Objects.jpg':'https://i.etsystatic.com/63015363/r/il/2c5956/7707540429/il_794xN.7707540429_o1rr.jpg',
 'Robot educativo 5.jpg':'https://img.alicdn.com/imgextra/i4/58240281/O1CN01uVZ8jS1Dwk3FdT80d_%21%2158240281.jpg',
 '3D PRINTED LION FACE.jpg':'https://i.etsystatic.com/32343131/r/il/b11aee/6966282296/il_fullxfull.6966282296_egrf.jpg',
 '3d Printed Dog.jpg':'https://i.etsystatic.com/64769836/r/il/ace3a6/7784457838/il_794xN.7784457838_po6a.jpg',
 'Fidget Cube 3.jpg':'https://buynebraska.com/cdn/shop/files/1-16Gabrielle-67.jpg?v=1741119649&width=1080',
 'FidgetSpinner1.jpg':'https://i.etsystatic.com/58177971/r/il/43143d/6845120649/il_1080xN.6845120649_4qab.jpg',
 '3d printed Piggy..webp':'https://fbi.cults3d.com/uploaders/2993031/illustration-file/9b8ac007-b3bf-4dd8-9c88-19a80538dc59/single_extrusion1.jpg',
 'Pink 3D Printed Stella Octangula.jpg':'https://makerworld.bblmw.com/makerworld/model/USa78646833dec7/design/2024-08-22_1c1ca7a7ebba6.jpg',
 'CreativeTools.se - PackshotCreator - 3D printed dragon model.jpg':'https://i.etsystatic.com/44857764/r/il/af6e71/6006897702/il_fullxfull.6006897702_9uih.jpg',
 'Printed red bear.jpg':'https://i.etsystatic.com/42296942/r/il/d9f498/7713414598/il_794xN.7713414598_mio2.jpg',
 '3D Printed Vase.jpg':'https://slimprintshop.com/cdn/shop/files/table-vase-lily-slimprint-4205530.jpg?v=1766205267&width=1350',
 '3D_printed_flower_pots.jpg':'https://i.etsystatic.com/54578729/r/il/258df8/7011902191/il_1080xN.7011902191_df0s.jpg',
 'Orange 3D-printed vase with wilted flower.jpg':'https://vesselahome.com.au/cdn/shop/files/CaribeVase00044.jpg?v=1768213542'
};
const commons=(file:string)=>internetPhotos[file]||'';
const products:Product[] = [
{id:'p01',name:'Menger Sponge Puzzle',category:'Cubes',description:'Geometrisches 3D-Druck-Puzzle mit verschachtelter Würfelstruktur. Beispielaufnahme eines gedruckten Modells.',imageFile:'3D printed Menger Sponge CUBtEZ.jpg',price:0,tags:['würfel','puzzle','geometrisch']},
{id:'p02',name:'3D Printed Robot',category:'Deko & mehr',description:'Gedruckte Roboterfigur als technisches Deko- und Sammlerobjekt. Details und Ausführung auf Anfrage.',imageFile:'3D Printed Robot.jpg',price:0,tags:['robot','figur','deko']},
{id:'p03',name:'Robotic Gripper',category:'Deko & mehr',description:'3D-gedruckter Greifer-Prototyp als technisches Anschauungsobjekt. Kein geprüftes Funktionsbauteil.',imageFile:'3D printed robotic gripper.jpg',price:0,tags:['greifer','robotik','technik']},
{id:'p04',name:'Dyson Schlauch-Adapter',category:'Deko & mehr',description:'Blau gedruckter Adapter mit abgestuften Anschlüssen. Passform und Kompatibilität vor Einsatz prüfen.',imageFile:'3D printed adaptor backside.jpg',price:0,tags:['adapter','funktionsteil','technik']},
{id:'p05',name:'Test Tube Rack',category:'Deko & mehr',description:'3D-gedruckter Reagenzglasständer als Organisationsbeispiel. Maße und Material vor Nutzung prüfen.',imageFile:'3D printed 2x6 test tube rack.jpg',price:0,tags:['halter','organisation','labor']},
{id:'p07',name:'Geometric Rabbit Sculpture',category:'Deko & mehr',description:'Minimalistische geometrische Hasenfigur als moderne Regal- und Schreibtischdekoration.',imageFile:'3D printed cartoon rabbit.JPG',price:0,tags:['hase','figur','deko']},
{id:'p08',name:'Translucent Globe Puzzle',category:'Cubes',description:'Durchscheinender 3D-gedruckter Globus als Puzzle- und Schreibtischobjekt.',imageFile:'Wikipedia Globe translucent 3D printed black background.jpg',price:0,tags:['globus','puzzle','geometrisch']},
{id:'p09',name:'Wave Desk Organizer',category:'Deko & mehr',description:'Mehrteiliger Stifte- und Schreibtisch-Organizer mit gerippter Oberfläche und mehreren Fächern.',imageFile:'3DPrinted Objects.jpg',price:0,tags:['organizer','schreibtisch','ordnung']},
{id:'p10',name:'3D Printed Object',category:'Deko & mehr',description:'Ein einzelnes 3D-gedrucktes Objekt als Beispiel für Form- und Materialexperimente.',imageFile:'3D Printed Object.jpg',price:0,tags:['objekt','design','deko']},
{id:'p11',name:'Monkey Cup',category:'Deko & mehr',description:'3D-gedruckter Becher mit Affenmotiv. Als Bildbeispiel; Volumen und Lebensmittelkontakt sind nicht geprüft.',imageFile:'3D PRINTED MONKEY CUP.jpg',price:0,tags:['becher','affee','deko']},
{id:'p12',name:'4-Axis Roboterarm',category:'Deko & mehr',description:'3D-gedruckter Roboterarm als Technik- und Lernprojekt. Elektronik und Servos sind nicht automatisch enthalten.',imageFile:'Robot educativo 5.jpg',price:0,tags:['roboterarm','technik','lernobjekt']},
{id:'p13',name:'Lion Relief',category:'Deko & mehr',description:'3D-gedrucktes Löwenrelief als Wand- oder Regaldekoration. Beispielaufnahme.',imageFile:'3D PRINTED LION FACE.jpg',price:0,tags:['löwe','relief','deko']},
{id:'p14',name:'Articulated Flexi Dog',category:'Flexi Toys',description:'Bewegliche Hundefigur mit gelenkigen Segmenten als Sammler- und Schreibtischbegleiter.',imageFile:'3d Printed Dog.jpg',price:0,tags:['hund','tier','flexi']},
{id:'p15',name:'3D Assembly Puzzle',category:'Cubes',description:'Steckbares 3D-Puzzle aus flachen Teilen, das zu einem räumlichen Modell zusammengesetzt wird.',imageFile:'How to Assembled 3D puzzle.jpg',price:0,tags:['puzzle','steckspiel','geometrisch']},
{id:'p16',name:'Fidget Cube 3',category:'Fidget Toys',description:'Klassischer Fidget-Würfel mit mehreren haptischen Flächen. Bildquelle zeigt eine reale Würfelaufnahme.',imageFile:'Fidget Cube 3.jpg',price:0,tags:['fidget','cube','würfel']},
{id:'p17',name:'Fidget Cube – Tall',category:'Fidget Toys',description:'Weitere Fidget-Cube-Ausführung aus einer separaten Produktaufnahme.',imageFile:'Fidget cube.jpg',price:0,tags:['fidget','cube','würfel']},
{id:'p18',name:'Gyro Fidget Spinner',category:'Slider',description:'Dreilappiger 3D-gedruckter Gyro-Spinner mit drei runden Drehflächen.',imageFile:'FidgetSpinner1.jpg',price:0,tags:['spinner','fidget','drehen']},
{id:'p19',name:'3D Printed Cat',category:'Deko & mehr',description:'3D-gedruckte Katzenfigur als Sammler- und Dekoobjekt. Beispielaufnahme.',imageFile:'3D PRINTED CAT.jpg',price:0,tags:['katze','tier','figur']},
{id:'p20',name:'Cat Piggy Bank',category:'Deko & mehr',description:'Katzenförmige Spardose mit dekorativen Details. Fassungsvermögen und Maße vor Verkauf festlegen.',imageFile:'3d printed Piggy..webp',price:0,tags:['spardose','katze','deko']},
{id:'p21',name:'Print-in-Place Fidget Cube',category:'Fidget Toys',description:'Kompakter Fidget-Würfel mit mehreren haptischen Flächen.',imageFile:'Print in place Fidget Cube.jpg',price:0,tags:['cube','würfel','fidget']},
{id:'p22',name:'Fidget Cube – Classic',category:'Fidget Toys',description:'Fidget-Würfel mit mehreren verschiedenen Klick- und Bewegungsflächen.',imageFile:'Fidget_Cube_--.jpg',price:0,tags:['cube','würfel','clicker']},
{id:'p23',name:'Fidget Spinner',category:'Slider',description:'Klassischer Fidget-Spinner aus einer realen Aufnahme eines 3D-gedruckten Modells.',imageFile:'Uni-Spinner.jpg',price:0,tags:['spinner','drehen','fidget']},
{id:'p24',name:'Toy Spinner',category:'Slider',description:'Drehbares Fidget-Spielzeug für kurze Bewegungspausen.',imageFile:'ToySpinner.jpg',price:0,tags:['spinner','drehen','fidget']},
{id:'p25',name:'Fidget Spinner – Detail',category:'Slider',description:'Eigenständige Spinner-Aufnahme mit anderem Blickwinkel und eigener Bilddatei.',imageFile:'Fidget Spinner.jpg',price:0,tags:['spinner','drehen','fidget']},
{id:'p26',name:'Geometric Fidget 17',category:'Fidget Toys',description:'Kompaktes geometrisches Fidget zum Mitnehmen.',imageFile:'Geometric fidget toys 17.jpg',price:0,tags:['geometrisch','fidget']},
{id:'p27',name:'Geometric Star Puzzle',category:'Cubes',description:'Geometrischer Sternkörper aus ineinandergreifenden Flächen als Schreibtisch-Puzzle.',imageFile:'Pink 3D Printed Stella Octangula.jpg',price:0,tags:['geometrisch','stern','puzzle']},
{id:'p28',name:'Fidget Toy Collection',category:'Fidget Toys',description:'Auswahl realer Fidget-Spielzeuge als Inspiration für die kleine Handspielzeug-Serie.',imageFile:'Fidget_Toys_1.jpg',price:0,tags:['fidget','spielzeug']},
{id:'p29',name:'Mini Clicker Cube',category:'Clicker',description:'Kleines Druck- und Klickspielzeug aus einer eigenen Fotoaufnahme.',imageFile:'Fidget_cute_antsy_labs.jpg',price:0,tags:['clicker','cube','klick']},
{id:'p30',name:'Little Bomb Fidget',category:'Clicker',description:'Markantes kleines Fidget-Objekt aus einer realen Aufnahme.',imageFile:'"Little Bomb" by MCZHI.jpg',price:0,tags:['clicker','fidget']},
{id:'p31',name:'Black Bear Sculpture',category:'Deko & mehr',description:'Moderne Bärenskulptur mit markanten geometrischen Konturen und matter Oberfläche.',imageFile:'Printed red bear.jpg',price:0,tags:['bär','figur','deko']},
{id:'p32',name:'Flexi Dragon – Blue',category:'Flexi Toys',description:'Bewegliche Drachenfigur mit segmentiertem Körper und flexiblen Gelenken.',imageFile:'CreativeTools.se - PackshotCreator - 3D printed dragon model.jpg',price:0,tags:['drache','flexi','tier']},
{id:'p33',name:'Dragon Print',category:'Flexi Toys',description:'Gedruckte Drachenfigur aus einer separaten Produktaufnahme.',imageFile:'Dragon print.jpg',price:0,tags:['drache','figur','flexi']},
{id:'p34',name:'Dragon Print 02',category:'Flexi Toys',description:'Weitere 3D-gedruckte Drachenfigur mit eigenem Foto.',imageFile:'Dragon print 2.jpg',price:0,tags:['drache','figur','flexi']},
{id:'p35',name:'Dragon Print 03',category:'Flexi Toys',description:'Eigenständige Drachenaufnahme aus der 3D-Druck-Fotoreihe.',imageFile:'Dragon print 3.jpg',price:0,tags:['drache','figur','flexi']},
{id:'p36',name:'LILY Ribbed Table Vase',category:'Deko & mehr',description:'Gerippte Tischvase mit eleganter schlanker Silhouette und matter Oberfläche.',imageFile:'3D Printed Vase.jpg',price:0,tags:['vase','deko','blumenvase']},
{id:'p37',name:'Printed Vase – Tall',category:'Deko & mehr',description:'Hohe dekorative Vase aus einer separaten 3D-Druck-Aufnahme.',imageFile:'3D_PRINTED_VASE.jpg',price:0,tags:['vase','deko']},
{id:'p38',name:'Geometric Planter',category:'Deko & mehr',description:'Runder Pflanztopf mit geometrischer Gitterstruktur für kleine Zimmerpflanzen.',imageFile:'3D_printed_flower_pots.jpg',price:0,tags:['blumentopf','pflanzen','deko']},
{id:'p39',name:'Confetti Spiral Vase',category:'Deko & mehr',description:'Spiralig gedrehte Statement-Vase mit floralem Arrangement als Wohnaccessoire.',imageFile:'Orange 3D-printed vase with wilted flower.jpg',price:0,tags:['vase','deko','blumen']},
{id:'p40',name:'3D Printed Rose Arrangement',category:'Deko & mehr',description:'Gedruckte Rosen und Vase aus einer realen Aufnahme – dekoratives Geschenk- und Wohnmotiv.',imageFile:'Flores 3D 02.jpg',price:0,tags:['blume','rose','deko']}
].map(p=>({...p,image:commons(p.imageFile),price:p.category==='Fidget Toys'?5.90:p.category==='Slider'||p.category==='Clicker'?4.90:p.category==='Flexi Toys'?8.90:p.category==='Cubes'?6.90:9.90,inquiryOnly:true})).filter(p=>['p16','p18'].includes(p.id));
const printers:Product[]=[
{id:'bambu-p2s',name:'Bambu Lab P2S',category:'3D-Drucker',description:'Geschlossener High-Speed-3D-Drucker. Preis und Verfügbarkeit bitte anfragen.',image:'https://storage.ghost.io/c/8d/d9/8dd9f85b-21c3-4782-bba8-8778cd8f2f93/content/images/size/w1200/2025/10/P2S--1-.jpg',imageFile:'Herstellerfoto',price:0,tags:['bambu','drucker'],inquiryOnly:true},
{id:'anycubic-kobra-s1-combo',name:'Anycubic Kobra S1 Combo',category:'3D-Drucker',description:'Geschlossener CoreXY-Drucker mit ACE Pro Mehrfarbsystem. Preis und Verfügbarkeit bitte anfragen.',image:'https://us-test.anycubic.com/cdn/shop/files/s1c.jpg?v=1746611938&width=900',imageFile:'Herstellerfoto',price:0,tags:['anycubic','drucker'],inquiryOnly:true}
];
const newFidgets:Product[]=[{"id":"f01","name":"Infinity Cube – Snap-Fit","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/404460/images/3369074_4aab4b3e-c8bb-4842-9985-b45fcef674e3/thumbs/inside/1280x960/jpg/20230220_143519.webp","imageFile":"fidget-01.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f02","name":"Infinity Cube – Multicolor","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/34059/images/336124_79d9dc26-ae90-4fe5-b8de-d736025af06b/thumbs/inside/1280x960/jpg/d2b5ca33bd970f64a6301fa75ae2eb22_display_large_34.webp","imageFile":"fidget-02.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f03","name":"Ultimate Folding Infinity Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://i.etsystatic.com/38728207/r/il/7c99ae/7198083447/il_1080xN.7198083447_8r6j.jpg","imageFile":"fidget-03.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f04","name":"Mini Pocket Infinity Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US61fad4a6664c5a/design/2025-11-19_5c433085b09bb8.jpeg","imageFile":"fidget-04.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f05","name":"Print-in-Place Fidget Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/346238/images/2947769_086b0679-97d2-488c-a0fb-64866422d063/thumbs/inside/1280x960/jpeg/5a226b2cd51ccafd64f3021e1e935203_display_large_346238.webp","imageFile":"fidget-05.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f06","name":"Rounded Infinity Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/346257/images/2947977_caca28cc-477a-4fcc-9b73-5891c35b7949/thumbs/inside/1280x960/jpg/4d41394ea57ed9c63bd112a12c11eebc_display_large_346257.webp","imageFile":"fidget-06.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f07","name":"Flexible-Hinge Infinity Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/34040/images/335863_c051277a-af72-41c9-8492-5675659227c5/thumbs/inside/1280x960/jpg/d2b5ca33bd970f64a6301fa75ae2eb22_display_large_34.webp","imageFile":"fidget-07.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f08","name":"MegaClicker 9000","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/321283/images/2774428_e7c9077d-fef7-466e-9159-11362f1b86a0/thumbs/inside/1280x960/png/megaclicker9000.webp","imageFile":"fidget-08.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f09","name":"Compliant Clicker Keychain","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/232031/images/2108872_d3cc4626-c725-41d5-8da0-534936b47f75/thumbs/inside/1280x960/jpg/dsc_0504.webp","imageFile":"fidget-09.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f10","name":"Triple Rail Slider","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/6668deb5-5b44-44e4-b3ff-1b0c00cf5225/images/12342796_e176202f-6c03-47fc-bea0-81cb62b0c210_13bc3730-5209-421e-8882-236caccd610b/thumbs/inside/1280x960/png/40b817odtysmd906.webp","imageFile":"fidget-10.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f11","name":"Ultimate Multi-Action Fidget Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/234930/images/2130917_1f13bacb-b0f5-45ea-98ef-e3456cc5058f/thumbs/inside/1280x960/jpg/img_1099.webp","imageFile":"fidget-11.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f12","name":"Textured Infinity Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/USe640fc11c1fe00/design/bcc45b2337efc3c7.png","imageFile":"fidget-12.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f13","name":"Mini Pocket Cube 7g","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/USf9f7b9437dd024/design/2025-01-19_fe2ffe0c782f3.gif","imageFile":"fidget-13.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f14","name":"Silent Fidget Cube – 6 Functions","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://i.etsystatic.com/39453764/r/il/026cae/7650403721/il_fullxfull.7650403721_7xlx.jpg","imageFile":"fidget-14.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f15","name":"Itty Bitty Slider Clicker","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/205599/stls/1889722_a9293839-eebc-4e09-9314-aea8fce294a2/thumbs/inside/1280x960/png/top_preview.webp","imageFile":"fidget-15.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f16","name":"Magnetic Fidget Switch","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/793902/stls/6150229_50f34e6d-a104-4400-9ff3-41ae94da7fec_defa2ce1-e733-4e26-a5a2-b5254095cde0/thumbs/inside/1280x960/png/slider-indent_preview.webp","imageFile":"fidget-16.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f17","name":"Bistable Snap Clicker","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/230835/images/2122096_8589ec22-b74c-439a-bfb6-b39db5846dcd/thumbs/inside/1280x960/jpg/pxl_20220629_164539700.webp","imageFile":"fidget-17.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f18","name":"Bike Chain Gear Fidget","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/318113/images/2750906_25126164-8654-499a-aecd-80c4dc76577c/thumbs/inside/1280x960/jpg/gear-chain-fidget.webp","imageFile":"fidget-18.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f19","name":"Ball-Bearing Gear Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/5863dd87-7446-4f5e-a6d1-5221b3fb63b0/images/11474421_898d74cb-3345-4b06-903e-4a3fcf21da25_793bb39c-cb29-409a-adeb-798468698d02/thumbs/inside/1280x960/png/gemini_generated_image_knlyiknlyiknlyik.webp","imageFile":"fidget-19.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f20","name":"Tri-Orbit Planetary Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/84fa0253-ed61-4671-9e4d-1cc4b149a4c5/images/13478951_f9a6f686-e1ab-493c-bed6-d36628caca63_09afde9f-497b-49c5-b489-64cfab29f12a/thumbs/inside/1280x960/png/gear_2026-aug-02_04-54-46am-000_customizedview4787833093.webp","imageFile":"fidget-20.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f21","name":"Helical Gear Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/927564/images/7073732_e7d9915d-aeb6-46f7-9e85-7e401167e575_e21dec23-0837-465e-8dc8-b0bdb2b5938f/ezgif-5-6df36a34eb.gif","imageFile":"fidget-21.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f22","name":"Meshing Finger Gear Rings","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/bf2f7de7-e040-42ff-8d59-7714f9a79fac/images/13627688_b9c1be7b-226d-4783-b10f-12a8756bbd3e_1b23f800-8fc3-40ba-860c-9fb675804ce6/thumbs/inside/1280x960/png/new-project-3.webp","imageFile":"fidget-22.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f23","name":"Articulated Fidget Chain","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/c3f2f8df-7518-45cb-ad4c-37785dae881e/images/9963525_a3b7e871-93b9-4760-b4d8-c28adce4b79b_e564af23-c5a3-40c7-9832-2e4fcbe6ffe8/thumbs/inside/1280x960/jpg/img_239043.webp","imageFile":"fidget-23.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f24","name":"Round Marble Maze","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/cddb180a-2af6-4679-9878-c5872093a727/images/12915465_845f7c86-1704-453e-a536-f2da346b7f3a_6231bcd1-53b9-49ae-8bca-889703480b79/thumbs/inside/1280x960/jpeg/marble-maze-foto-2.webp","imageFile":"fidget-24.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f25","name":"3×3 Fidget Maze Cube","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/233288/images/2118484_b7b18479-a599-477e-b836-521730e0befa/thumbs/inside/1280x960/jpg/pxl_20220628_160050801.webp","imageFile":"fidget-25.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f26","name":"Worry Stone – Smooth","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/344278/images/2933824_7f5c6f37-43f3-43ab-9f9a-e39e13bdcd31/thumbs/inside/1280x960/jpg/pxl_20221219_130758010portrait.webp","imageFile":"fidget-26.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f27","name":"Worry Stone – Textured","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/58198/images/610274_4f72c73d-827d-4e6d-b6d4-08d34ca1e04a/thumbs/inside/1280x960/jpg/large_display_screen_shot_2021-02-24_at_35130_pm_.webp","imageFile":"fidget-27.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f28","name":"Square Frame Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/650237/stls/5129270_f03f708d-ae0a-420f-b098-3dee4823ea9d_738d81b4-86d9-471c-8ef7-9c188ee4364a/thumbs/inside/1280x960/png/square-fidget-spinner_preview.webp","imageFile":"fidget-28.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f29","name":"Gear Pencil Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/656953/stls/5178462_3787b290-db2b-4601-b4d7-a5a6b49253ac_af663e78-ebd2-441a-87ac-2fdf5aecf316/thumbs/inside/1280x960/png/gear-print-in-place-pencil-spinner-frikarte3d_preview.webp","imageFile":"fidget-29.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f30","name":"Magnetic Bug Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/295128/images/2589737_0e6a9276-e124-46b0-ab25-0d24eb299f62/thumbs/inside/1280x960/jpg/img_7313.webp","imageFile":"fidget-30.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f31","name":"Print-in-Place Hand Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/714347/stls/5602040_a2be4a6d-3fe8-4fc9-b014-da8f5539a641_669db350-a748-4993-bf14-75c883347b90/thumbs/inside/1280x960/png/spinner_025tolerance_preview.webp","imageFile":"fidget-31.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f32","name":"Wheel & Tire Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/18517/stls/180146_b3a3a425-dd4a-4e44-9602-d1810d7ca644/thumbs/inside/1280x960/png/wheel_preview.webp","imageFile":"fidget-32.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f33","name":"Bolty Nut & Bolt Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/468658/images/3852852_97eb3e12-87b8-4931-82f9-82f812eb10c0/thumbs/inside/1280x960/png/c54c8050-5514-4339-ab7a-9747d204e421.webp","imageFile":"fidget-33.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f34","name":"Ninja Star Gear Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/15c6d51a-404a-43b1-af78-409c3443061e/images/13440982_288b2314-fc42-489b-ab99-f60e75c163a0_9d7ce7ac-f5fd-4046-9611-12b4bf71dff9/thumbs/inside/1280x960/jpg/gear-shuriken1.webp","imageFile":"fidget-34.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f35","name":"Ninja Star Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/617542/images/4900455_9a53a3df-2465-4e7d-be51-f9bbb46f98de_001ce8a5-6b5d-4634-bd90-b8b13250c6ad/thumbs/inside/1280x960/jpg/container_ninja-star-fidget-spinner-for-children-3d-printing-162394.webp","imageFile":"fidget-35.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f36","name":"Hexagon Gear Fidget","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/38432/images/379676_ca7a90b0-c7c5-48ee-b4b0-a97de5acb4c7/thumbs/inside/1280x960/png/large_display_gear_fidget_toy_05_-_hexa_-_render_.webp","imageFile":"fidget-36.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f37","name":"Donut Marble Keychain","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/f3c9bbaa-71ac-4d7a-b976-bc9c2afdc39d/images/12900286_5decba73-c5bf-4f2d-b5f0-2489bd38440d_016aa8fd-6112-4b2e-b774-88a44dcd0d56/thumbs/inside/1280x960/jpeg/donut.webp","imageFile":"fidget-37.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f38","name":"Marble Loop Fidget","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US17d187a45795a3/design/2024-12-14_93cff22e6eaa1.jpg","imageFile":"fidget-38.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f39","name":"Race Wheel Clicky Spinner","category":"Slider","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/USbcc40ea168d9c2/design/454544618299c0cf.jpg","imageFile":"fidget-39.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f40","name":"Clover Magnetic Slider","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/77894/stls/843952_525f4471-a32a-4c8a-8dda-f30e318e23af/thumbs/inside/1280x960/png/2021-10_fidget-slider_reve_preview.webp","imageFile":"fidget-40.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f41","name":"Spade Magnetic Slider","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/559408/images/4485050_e5753248-88e5-4475-8d3f-094984e5a1fe/thumbs/inside/1280x960/png/3378bc22-07de-49ca-bdf8-33018545fd0e.webp","imageFile":"fidget-41.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f42","name":"Magnetic Slide Fidget","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/459232/stls/3781593_41dda7ac-a21f-4e33-a77b-c4c9315dc5ef/thumbs/inside/1280x960/png/fidget-button-4x1mm_preview.webp","imageFile":"fidget-42.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f43","name":"Hexagon Snap Slider","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://media.printables.com/media/prints/818968/images/6325479_7159e68c-2404-41ba-83fc-244039395b50_3a1cc195-d59e-4a43-9fd8-e9e6a45bebb0/thumbs/inside/1280x960/jpg/20240325_010941.webp","imageFile":"fidget-43.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f44","name":"Multi-Action Grip Fidget","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US44a50637a12df0/design/2025-12-30_d4bee115ef8798.jpg","imageFile":"fidget-44.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f45","name":"Magnetic Slider Spinner","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US4f75ed5e5f1e9b/design/2025-12-28_fbd8bca8bfe4d.jpg","imageFile":"fidget-45.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f46","name":"Alpha 5-in-1 Fidget","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/USa8fd19def474f0/design/eeba4ecb840e9b3d.jpg","imageFile":"fidget-46.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f47","name":"Oreo Cookie Slider","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US43bef941b9db90/design/2025-01-01_dd47b5730e2b6.jpg","imageFile":"fidget-47.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f48","name":"Tako Sweet Clicker","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US5084ddeee9e2b8/design/168b61961fc82b9a.png","imageFile":"fidget-48.webp","price":4.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f49","name":"Classic Slide Clicker","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/US6d246f3e440cde/design/2025-01-16_6580313a1dc97.png","imageFile":"fidget-49.webp","price":6.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true},{"id":"f50","name":"RushSlider Magnetic Fidget","category":"Fidget Toys","description":"3D-gedrucktes Fidget Toy zum Drehen, Klicken, Schieben oder Bewegen. Beispielaufnahme; Farbe und Ausführung können angepasst werden.","image":"https://makerworld.bblmw.com/makerworld/model/USfaa3c6abcb7372/design/2025-07-31_b303c10fcd78.gif","imageFile":"fidget-50.webp","price":5.9,"tags":["fidget","3d-druck","spielzeug"],"inquiryOnly":true}];
const catalog=[...products,...newFidgets];
const photoCredits:Record<string,string>={
 '3D printed Menger Sponge CUBtEZ.jpg':'Foto: Nevit Dilmen · CC BY-SA 3.0 · Ausschnitt ↗',
 '3D Printed Robot.jpg':'Foto: Sheehampster · CC BY-SA 3.0 · Ausschnitt ↗',
 '3D printed robotic gripper.jpg':'Foto: Simiprof · CC0 1.0 ↗',
 '3D printed adaptor backside.jpg':'Foto: David English · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D printed 2x6 test tube rack.jpg':'Foto: Frank Markesteijn · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D printed chair.jpg':'Foto: Luckypogo22737 · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D printed cartoon rabbit.JPG':'Foto: Dem112358 · CC BY-SA 4.0 · Ausschnitt ↗',
 'Wikipedia Globe translucent 3D printed black background.jpg':'Foto: Slashme · CC BY-SA 4.0 · Ausschnitt ↗',
 '3DPrinted Objects.jpg':'Foto: Vitor.Ger · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D Printed Object.jpg':'Foto: जाधव प्रियांका · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D PRINTED MONKEY CUP.jpg':'Foto: Sumanbargavr · CC BY-SA 4.0 · Ausschnitt ↗',
 'Robot educativo 5.jpg':'Foto: Diego Fernando Marin · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D PRINTED LION FACE.jpg':'Foto: Sumanbargavr · CC BY-SA 4.0 · Ausschnitt ↗',
 '3d Printed Dog.jpg':'Foto: Sumanbargavr · CC BY-SA 4.0 · Ausschnitt ↗',
 'How to Assembled 3D puzzle.jpg':'Foto: Mkt llf · CC BY-SA 3.0 · Ausschnitt ↗',
 'Fidget Cube 3.jpg':'Foto: Suyash.dwivedi · CC BY-SA 4.0 · Ausschnitt ↗',
 'Fidget cube.jpg':'Foto: АвиаторРедакторо · CC0 1.0 ↗',
 'Pink 3D Printed Stella Octangula.jpg':'Foto: Regular Polyhedron · CC BY-SA 4.0 · Ausschnitt ↗',
 'FidgetSpinner1.jpg':'Foto: Zuissii · CC BY-SA 4.0 · Ausschnitt ↗',
 '3D PRINTED CAT.jpg':'Foto: Sumanbargavr · CC BY-SA 4.0 · Ausschnitt ↗',
 '3d printed Piggy..webp':'Foto: Sumanbargavr · CC BY-SA 4.0 · Ausschnitt ↗',
 'Printed red bear.jpg':'Foto: Robin Zitt · CC BY-SA 4.0 · Ausschnitt ↗',
 'CreativeTools.se - PackshotCreator - 3D printed dragon model.jpg':'Foto: Creative Tools AB · CC BY 2.0 · Ausschnitt ↗'
};
const photoSources:Record<string,{url:string;credit:string}>={
 '3D printed Menger Sponge CUBtEZ.jpg':{url:'https://cults3d.com/en/3d-model/art/mathematical-art-fractal-art-menger-sponge-puzzle',credit:'Cults3D · Menger-Schwamm'},
 '3D Printed Robot.jpg':{url:'https://makerworld.com/en/models/1209842-cute-robot-buddy-emmi',credit:'MakerWorld · Robot Buddy'},
 '3D printed robotic gripper.jpg':{url:'https://www.botnroll.com/pt/garras/1498-garra-bot-n-roll-v2-c-servo-.html',credit:'Bot’n Roll · Greifer'},
 '3D printed adaptor backside.jpg':{url:'https://tinkerine.com/topic/196/dyson-vacuum-hose-adaptor',credit:'Tinkerine · Adapter'},
 '3D printed 2x6 test tube rack.jpg':{url:'https://www.nexprint.com/en/models/G9379862',credit:'Nexprint · Reagenzglasständer'},
 '3D printed cartoon rabbit.JPG':{url:'https://www.etsy.com/listing/4335305027/modern-bunny-decor-3d-printed-geometric',credit:'Etsy · Hasenfigur'},
 '3DPrinted Objects.jpg':{url:'https://www.etsy.com/listing/4404629267/pink-wave-desk-organizer-3d-printed',credit:'Etsy · Schreibtisch-Organizer'},
 'Robot educativo 5.jpg':{url:'https://www.xiaodingchui.com/product/49713.html',credit:'MakerBuying · Roboterarm'},
 '3D PRINTED LION FACE.jpg':{url:'https://www.etsy.com/listing/4325428783/lion-head-relief',credit:'Etsy · Löwenrelief'},
 '3d Printed Dog.jpg':{url:'https://www.etsy.com/listing/4465499567/articulated-dog-figure-3d-printed-beagle',credit:'Etsy · Flexi-Hund'},
 'Fidget Cube 3.jpg':{url:'https://buynebraska.com/products/infinity-cube-fidget-cube',credit:'BuyNebraska · Fidget Cube'},
 'FidgetSpinner1.jpg':{url:'https://www.etsy.com/listing/1890032392/3d-printed-gyro-fidget-spinner-fun-toy',credit:'Etsy · Gyro Spinner'},
 '3d printed Piggy..webp':{url:'https://cults3d.com/en/3d-model/art/schrodinky-british-shorthair-cat-in-a-box-3d-printable-multi-part-model-single-extrusion-package',credit:'Cults3D · Katzen-Spardose'},
 'Pink 3D Printed Stella Octangula.jpg':{url:'https://makerworld.com/en/models/600874',credit:'MakerWorld · Stern-Polyeder'},
 'CreativeTools.se - PackshotCreator - 3D printed dragon model.jpg':{url:'https://www.etsy.com/listing/1719106698/flexi-horned-dragon-stl-file-articulated',credit:'Etsy · Flexi-Drache'},
 'Printed red bear.jpg':{url:'https://www.etsy.com/listing/4313151021/modern-bear-statue-3d-printed-black-bear',credit:'Etsy · Bärenfigur'},
 '3D Printed Vase.jpg':{url:'https://slimprintshop.com/products/vase-lily',credit:'Slimprint · Vase LILY'},
 '3D_printed_flower_pots.jpg':{url:'https://www.etsy.com/listing/4324954553/modern-twiggy-3d-printed-planter-pot',credit:'Etsy · Pflanztopf'},
 'Orange 3D-printed vase with wilted flower.jpg':{url:'https://vesselahome.com.au/products/confetti-vase',credit:'Vessela · Confetti Vase'}
};
newFidgets.forEach(p=>{photoSources[p.imageFile]={url:'https://lincolnprintlab.com/fidgets.html',credit:'Lincoln Print Lab · Bildquelle / Modellübersicht'}});
const $=<T extends HTMLElement>(s:string)=>document.querySelector<T>(s)!;
const euro=(n:number)=>new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(n);
const SALE_END=Date.parse('2027-01-03T00:00:00+01:00');
const saleActive=Date.now()<SALE_END;
const salePrice=(price:number)=>saleActive?Math.round(price*80)/100:price;
const priceLabel=(p:Product)=>p.price>0?euro(salePrice(p.price)):'Nicht verfügbar';
const priceMarkup=(p:Product)=>p.price>0&&saleActive?`<span class="old-price">${euro(p.price)}</span><strong class="sale-price">${euro(salePrice(p.price))}</strong><small class="sale-tag">−20 % Neujahrsangebot</small>`:priceLabel(p);
const normalize=(s:string)=>s.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').trim();
const CART_KEY='crazy3d-inquiry-cart';
function readCart():Array<[string,number]>{
 try{
  const saved=JSON.parse(localStorage.getItem(CART_KEY)||'[]');
  if(!Array.isArray(saved))return [];
  return saved.filter((entry):entry is [string,number]=>Array.isArray(entry)&&typeof entry[0]==='string'&&catalog.some(p=>p.id===entry[0])&&Number.isInteger(entry[1])&&entry[1]>0&&entry[1]<=50);
 }catch{return []}
}
const cart=new Map<string,number>(readCart());
let activeProduct:Product|undefined;
function message(t:string){const el=$('#toast');el.textContent=t;el.classList.add('show');window.setTimeout(()=>el.classList.remove('show'),2800)}
const HOME_TITLE='Grazy 3D – Fidget Toys zum Spielen, Klicken und Drehen';
const HOME_DESCRIPTION='Entdecke Fidget Cubes und Spinner von Grazy 3D – 3D-gedruckte Spielzeuge für die Hände.';
function setProductMeta(product?:Product){
 const url=product?`${window.location.origin}${window.location.pathname}?product=${encodeURIComponent(product.id)}`:`${window.location.origin}${window.location.pathname}`;
 const title=product?`${product.name} | Grazy 3D`:HOME_TITLE;
 const description=product?`${product.description} Preis und Verfügbarkeit auf Anfrage bei Grazy 3D.`:HOME_DESCRIPTION;
 document.title=title;
 const meta=document.querySelector<HTMLMetaElement>('meta[name="description"]');if(meta)meta.content=description;
 const canonical=document.querySelector<HTMLLinkElement>('link[rel="canonical"]');if(canonical)canonical.href=url;
 const ogTitle=document.querySelector<HTMLMetaElement>('meta[property="og:title"]');if(ogTitle)ogTitle.content=title;
 const ogDescription=document.querySelector<HTMLMetaElement>('meta[property="og:description"]');if(ogDescription)ogDescription.content=description;
 const ogUrl=document.querySelector<HTMLMetaElement>('meta[property="og:url"]');if(ogUrl)ogUrl.content=url;
 const oldSchema=document.querySelector<HTMLScriptElement>('#product-schema');
 if(product){
  const schema=oldSchema||document.createElement('script');schema.id='product-schema';schema.type='application/ld+json';
  schema.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:product.name,description:product.description,image:product.image,category:product.category,brand:{'@type':'Brand',name:'Grazy 3D'},url});
  if(!oldSchema)document.head.append(schema);
 }else if(oldSchema){oldSchema.remove()}
}
function openProduct(p:Product,updateUrl=true){
 activeProduct=p;if(updateUrl)history.pushState({product:p.id},'',`?product=${encodeURIComponent(p.id)}`);setProductMeta(p);
 const art=$('#detail-art');art.replaceChildren();art.className='detail-art';
 const img=document.createElement('img');img.className='detail-photo';img.src=p.image;img.alt=p.name+' – Produktaufnahme';img.onerror=()=>{const fallback=document.createElement('div');fallback.className='photo-fallback detail-fallback';fallback.innerHTML='<span>GRAZY 3D</span><strong>'+p.name.replace(/[&<>"']/g,'')+'</strong><small>Bildquelle momentan nicht erreichbar</small>';art.replaceChildren(fallback)};art.append(img);
 $('#detail-category').textContent=p.category;$('#detail-title').textContent=p.name;$('#detail-description').textContent=p.description+' Fotoquelle und Lizenzhinweise findest du über den Link unter der Produktkarte.';$('#detail-price').innerHTML=priceMarkup(p);
 const oldPrintInfo=$('#print-info');if(oldPrintInfo)oldPrintInfo.remove();
 const printInfo=document.createElement('section');printInfo.id='print-info';printInfo.className='print-info';
 const printTitle=document.createElement('h3');printTitle.textContent='DRUCKDATEI & DRUCKTIPPS';
 const printStatus=document.createElement('p');printStatus.className='print-status';printStatus.textContent='Modell-Datei noch nicht direkt zugeordnet – hier kannst du passende STL-/3MF-Dateien suchen.';
 const printLinks=document.createElement('div');printLinks.className='model-links';
 const searchTerms=encodeURIComponent(p.name+' 3D printable STL');
 [{label:'Auf Printables suchen ↗',url:'https://www.printables.com/search?q='+searchTerms},{label:'Auf Thingiverse suchen ↗',url:'https://www.thingiverse.com/search?q='+searchTerms}].forEach(item=>{const link=document.createElement('a');link.href=item.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=item.label;printLinks.append(link)});
 const printTips=document.createElement('p');printTips.className='print-tips';printTips.textContent='Startwerte zum Testen: PLA, 0,20 mm Schichthöhe, 2–3 Wandlinien und 10–15 % Infill. Stützstrukturen und Ausrichtung immer anhand der konkreten Datei im Slicer prüfen. Bei beweglichen/Print-in-Place-Modellen zuerst einen kleinen Testdruck machen.';
 const licenseNote=document.createElement('small');licenseNote.textContent='Vor dem Drucken Lizenz und Nutzungsrechte auf der Original-Modellseite prüfen. Viele Dateien erlauben nur private Nutzung – nicht automatisch den Verkauf der gedruckten Teile.';
 printInfo.append(printTitle,printStatus,printLinks,printTips,licenseNote);
 $('#detail-description').after(printInfo);
 const sourceLink=document.createElement('a');sourceLink.className='photo-credit detail-photo-credit';sourceLink.href=photoSources[p.imageFile]?.url||'#';sourceLink.target='_blank';sourceLink.rel='noopener noreferrer';sourceLink.textContent=(photoSources[p.imageFile]?.credit||'Fotoquelle ansehen')+' ↗';printInfo.prepend(sourceLink);
 ($('#detail-add') as HTMLButtonElement).textContent='In den Warenkorb';const dialog=$('#product-detail') as HTMLDialogElement;if(!dialog.open)dialog.showModal();
}
function renderCatalog(){
 const grid=$('.products');grid.replaceChildren();
 catalog.forEach((p,i)=>{
  const card=document.createElement('article');const cat=p.category==='Slider'?'slider':'fidget';
  card.dataset.category=cat;card.dataset.name=p.name;card.dataset.originalOrder=String(i);
  const btn=document.createElement('a');btn.className='art product-image';btn.href='/?product='+encodeURIComponent(p.id);btn.dataset.product=p.id;btn.setAttribute('aria-label',p.name+' ansehen');
  const img=document.createElement('img');img.className='product-photo';img.src=p.image;img.alt=p.name+' – Produktaufnahme';img.loading='lazy';img.decoding='async';img.onerror=()=>{const fallback=document.createElement('div');fallback.className='photo-fallback';const label=document.createElement('span');label.textContent='GRAZY 3D';const title=document.createElement('strong');title.textContent=p.name;const note=document.createElement('small');note.textContent='Foto gerade nicht erreichbar';fallback.append(label,title,note);btn.replaceChildren(fallback)};btn.append(img);
  const hover=document.createElement('b');hover.textContent='Produkt ansehen';btn.append(hover);
  const small=document.createElement('small');small.textContent=String(i+1).padStart(2,'0')+' · '+p.category.toUpperCase();
  const meta=document.createElement('div');const h=document.createElement('h3');h.textContent=p.name;const price=document.createElement('strong');price.innerHTML=priceMarkup(p);meta.append(h,price);
  const desc=document.createElement('p');desc.textContent=p.description;
  card.append(btn,small,meta,desc);
  if(p.category!=='3D-Drucker'){
   const credit=document.createElement('a');credit.className='photo-credit';credit.href=photoSources[p.imageFile]?.url||'#';credit.target='_blank';credit.rel='noopener noreferrer';credit.textContent=(photoSources[p.imageFile]?.credit||'Fotoquelle ansehen')+' ↗';card.append(credit)
  }
  grid.append(card);
  btn.addEventListener('click',event=>{event.preventDefault();openProduct(p)});
 });
 $('#result-count').textContent=catalog.length+' Fidget Toys';
}
function drawCart(){
 const list=$('#cart-items');list.replaceChildren();let count=0,total=0;
 cart.forEach((q,id)=>{const p=catalog.find(x=>x.id===id);if(!p)return;count+=q;total+=salePrice(p.price)*q;
  const line=document.createElement('div');line.className='cart-line';const info=document.createElement('div');info.className='cart-line-info';const name=document.createElement('b');name.textContent=p.name;const sub=document.createElement('small');sub.textContent=q+' Stück · '+priceLabel(p)+' je Stück';info.append(name,sub);
  const controls=document.createElement('div');controls.className='cart-controls';const minus=document.createElement('button');minus.textContent='−';minus.setAttribute('aria-label','Menge verringern');minus.onclick=()=>update(p.id,-1);const plus=document.createElement('button');plus.textContent='+';plus.setAttribute('aria-label','Menge erhöhen');plus.onclick=()=>update(p.id,1);controls.append(minus,plus);line.append(info,controls);list.append(line);
 });
 if(!count){const empty=document.createElement('p');empty.className='cart-empty';empty.textContent='Dein Warenkorb wartet auf das erste Lieblingsstück.';list.append(empty)}
 $('#cart-count').textContent=String(count);$('#cart-count-label').textContent=count?'('+count+' Artikel)':'';$('#total').textContent=count?euro(total):'—';($('#checkout') as HTMLButtonElement).disabled=!count;
 try{localStorage.setItem(CART_KEY,JSON.stringify([...cart.entries()]))}catch{}
}
function update(id:string,delta:number){const q=(cart.get(id)||0)+delta;if(q<1)cart.delete(id);else cart.set(id,q);drawCart()}
function renderHeroGallery(){
 const host=$('#hero-gallery');host.replaceChildren();
 const picks=[
  {id:'p16',label:'FIDGET CUBE'},
  {id:'p18',label:'SPIN TO FOCUS'}
 ];
 picks.forEach((pick,index)=>{
  const product=products.find(p=>p.id===pick.id);if(!product)return;
  const card=document.createElement('article');card.className='hero-gallery-card gallery-card-'+(index+1);
  const img=document.createElement('img');img.src=product.image;img.alt=product.name+' – Produktaufnahme';img.loading=index===0?'eager':'lazy';img.decoding='async';
  img.onerror=()=>{card.classList.add('is-fallback');img.remove();const fallback=document.createElement('div');fallback.className='hero-gallery-fallback';fallback.textContent=product.name+' · Foto nicht erreichbar';card.prepend(fallback)};
  const caption=document.createElement('div');caption.className='hero-gallery-caption';
  const label=document.createElement('span');label.textContent=pick.label;
  const name=document.createElement('strong');name.textContent=product.name;
  const credit=document.createElement('a');credit.href=photoSources[product.imageFile]?.url||'#';credit.target='_blank';credit.rel='noopener noreferrer';credit.textContent=(photoSources[product.imageFile]?.credit||'Fotoquelle')+' ↗';
  caption.append(label,name,credit);card.append(img,caption);host.append(card);
 });
}
renderCatalog();
renderHeroGallery();
const initialProductId=new URLSearchParams(window.location.search).get('product');
const initialProduct=catalog.find(p=>p.id===initialProductId);
if(initialProduct)openProduct(initialProduct,false);else setProductMeta();
window.addEventListener('popstate',()=>{
 const id=new URLSearchParams(window.location.search).get('product');
 const product=catalog.find(p=>p.id===id);
 if(product)openProduct(product,false);
 else{const dialog=$('#product-detail') as HTMLDialogElement;if(dialog.open)dialog.close();else setProductMeta()}
});
document.querySelectorAll<HTMLButtonElement>('.filter').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll<HTMLButtonElement>('.filter').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
 button.classList.add('active');button.setAttribute('aria-pressed','true');filter();
}));
function filter(){
 const category=$('.filter.active')?.dataset.filter||'all';const query=normalize(($('#search') as HTMLInputElement).value);const cards=[...$('.products').querySelectorAll<HTMLElement>('article')];const sort=($('#sort-products') as HTMLSelectElement).value;
 cards.forEach(card=>{const p=catalog.find(x=>x.id===card.querySelector<HTMLElement>('[data-product]')?.dataset.product);const cat=card.dataset.category||'';const text=p?[p.name,p.category,p.description,...p.tags].join(' '):'';card.hidden=!((category==='all'||category===cat)&&(!query||normalize(text).includes(query)))});
 cards.sort((a,b)=>{if(sort==='name')return(a.dataset.name||'').localeCompare(b.dataset.name||'','de');return Number(a.dataset.originalOrder)-Number(b.dataset.originalOrder)});cards.forEach(c=>$('.products').append(c));
 const shown=cards.filter(c=>!c.hidden).length;$('#result-count').textContent=shown+' Produkte gefunden';$('#empty').hidden=shown>0;
}
$('#search').addEventListener('input',filter);$('#sort-products').addEventListener('change',filter);filter();
$('#detail-add').addEventListener('click',()=>{
 if(!activeProduct)return;update(activeProduct.id,1);($('#product-detail') as HTMLDialogElement).close();setCartOpen(true);message(activeProduct.name+' wurde zum Anfragekorb hinzugefügt.');
});
$('#close-detail').addEventListener('click',()=>($('#product-detail') as HTMLDialogElement).close());
$('#product-detail').addEventListener('close',()=>{
 if(new URLSearchParams(window.location.search).has('product'))history.replaceState(null,'',window.location.pathname);
 setProductMeta();
});
function setCartOpen(open:boolean){document.body.classList.toggle('cart-open',open);$('#open-cart').setAttribute('aria-expanded',String(open));if(open)$('#close-cart').focus();else $('#open-cart').focus()}
$('#open-cart').addEventListener('click',()=>setCartOpen(true));$('#close-cart').addEventListener('click',()=>setCartOpen(false));$('#shade').addEventListener('click',()=>setCartOpen(false));
function renderOrderSummary(){const host=$('#order-summary');host.replaceChildren();let total=0;cart.forEach((quantity,id)=>{const p=catalog.find(x=>x.id===id);if(!p)return;total+=salePrice(p.price)*quantity;const line=document.createElement('p');line.textContent=quantity+' × '+p.name+' — '+euro(salePrice(p.price)*quantity);host.append(line)});const sum=document.createElement('strong');sum.textContent='Voraussichtlicher Gesamtbetrag: '+euro(total);host.append(sum)}
$('#checkout').addEventListener('click',async()=>{
 if(!cart.size)return;
 const button=$('#checkout') as HTMLButtonElement;
 button.disabled=true;button.textContent='Weiter zu Stripe …';
 try{
  const response=await api.post('/api/checkout',{items:[...cart.entries()].map(([id,quantity])=>({id,quantity}))});
  if(!response.data?.url)throw new Error('Stripe hat keinen Bezahl-Link geliefert.');
  window.location.assign(response.data.url);
 }catch(err){
  console.warn('Stripe checkout failed',err);
  message('Bezahlung konnte nicht gestartet werden. Bitte versuche es später erneut.');
  button.disabled=false;button.innerHTML='Sicher bezahlen <span>↗</span>';
 }
});$('#close-order').addEventListener('click',()=>($('#order') as HTMLDialogElement).close());
$('#order-form').addEventListener('submit',async e=>{e.preventDefault();if(!cart.size)return;const form=e.currentTarget as HTMLFormElement;const d=new FormData(form);const button=form.querySelector<HTMLButtonElement>('button[type=submit]');if(button){button.disabled=true;button.textContent='Wird gesendet …'}try{const response=await api.post('/api/orders/request',{name:String(d.get('name')),email:String(d.get('email')),phone:String(d.get('phone')),address:String(d.get('address')),postalCode:String(d.get('postalCode')),city:String(d.get('city')),items:[...cart.entries()].map(([id,quantity])=>({id,quantity}))});cart.clear();drawCart();form.reset();($('#order') as HTMLDialogElement).close();message(response.data?.emailSent===false?'Anfrage gespeichert, aber die E-Mail konnte nicht bestätigt werden. Bitte kontaktiere uns.':'Danke! Deine Bestellanfrage wurde gesendet. Wir melden uns per E-Mail.')}catch(err){console.warn('order request failed',err);message('Die Bestellanfrage konnte nicht gesendet werden. Bitte versuche es erneut.')}finally{if(button){button.disabled=false;button.textContent='Bestellanfrage senden ↗'}}});
// Der Bezahlvorgang läuft sicher auf der gehosteten Stripe-Checkout-Seite.
$('#inquiry').addEventListener('submit',async e=>{e.preventDefault();const form=e.currentTarget as HTMLFormElement;const d=new FormData(form);const b=form.querySelector<HTMLButtonElement>('button');if(b)b.disabled=true;try{await api.post('/api/inquiries',{name:String(d.get('name')),email:String(d.get('email')),idea:String(d.get('idea'))});form.reset();message('Danke! Deine Anfrage ist angekommen.')}catch{message('Anfrage fehlgeschlagen. Bitte erneut versuchen.')}finally{if(b)b.disabled=false}});

$('#print-request').addEventListener('submit',async e=>{
 e.preventDefault();
 const form=e.currentTarget as HTMLFormElement;
 const d=new FormData(form);
 const button=form.querySelector<HTMLButtonElement>('button[type="submit"]');
 const file=d.get('modelFile') as File|null;
 if(file&&file.size>3*1024*1024){message('Die Datei darf maximal 3 MB groß sein.');return}
 if(button){button.disabled=true;button.textContent='Anfrage wird gesendet …'}
 try{
  let fileContent='';
  if(file&&file.size){
   fileContent=await new Promise<string>((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>{const result=String(reader.result||'');resolve(result.includes(',')?result.split(',')[1]:result)};
    reader.onerror=()=>reject(new Error('Datei konnte nicht gelesen werden.'));
    reader.readAsDataURL(file);
   });
  }
  await api.post('/api/print-requests',{
   name:String(d.get('name')),email:String(d.get('email')),
   material:String(d.get('material')),color:String(d.get('color')),
   quantity:Number(d.get('quantity')),description:String(d.get('description')),
   fileName:file&&file.size?file.name:'',fileContent,
   fileType:file&&file.size?file.type||'application/octet-stream':''
  });
  form.reset();
  message('Danke! Deine Druckanfrage ist angekommen. Wir melden uns mit einem Angebot.');
 }catch(err){
  console.warn('print request failed',err);
  message('Die Anfrage konnte nicht gesendet werden. Bitte versuche es erneut.');
 }finally{if(button){button.disabled=false;button.textContent='Druckanfrage senden ↗'}}
});

const aboutDialog=$('#about-page') as HTMLDialogElement;
document.querySelectorAll<HTMLAnchorElement>('[data-about-open]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();aboutDialog.showModal()}));
$('#close-about').addEventListener('click',()=>aboutDialog.close());
document.querySelectorAll<HTMLAnchorElement>('[data-about-close]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();aboutDialog.close();document.querySelector('#print-service')?.scrollIntoView({behavior:'smooth'})}));

$('#menu').addEventListener('click',()=>{const open=$('#nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',String(open));$('#menu').setAttribute('aria-label',open?'Menü schließen':'Menü öffnen')});document.querySelectorAll<HTMLAnchorElement>('#nav a').forEach(a=>a.addEventListener('click',()=>{$('#nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');$('#menu').setAttribute('aria-label','Menü öffnen')}));
drawCart();
const checkoutQuery=new URLSearchParams(window.location.search);
if(checkoutQuery.get('checkout')==='success'){
 const sessionId=checkoutQuery.get('session_id');
 history.replaceState(null,'',window.location.pathname);
 if(sessionId){
  api.post('/api/checkout/confirm',{sessionId}).then(()=>{
   cart.clear();drawCart();message('Danke! Zahlung bestätigt – deine Bestellung wurde an Grazy 3D gemeldet.');
  }).catch(()=>message('Zahlung wurde abgeschlossen. Die Bestellmeldung wird noch geprüft; bitte kontaktiere Grazy 3D, falls du keine Bestätigung siehst.'));
 }
}else if(checkoutQuery.get('checkout')==='cancel'){
 history.replaceState(null,'',window.location.pathname);
 message('Bezahlung abgebrochen – deine Auswahl ist noch im Warenkorb.');
}

const managerDialog=$('#manager-dialog') as HTMLDialogElement;
const managerLogin=$('#manager-login') as HTMLFormElement;
const managerCodeInput=$('#manager-code') as HTMLInputElement;
const managerStatus=$('#manager-status');
const managerPanel=$('#manager-panel');
const managerRequests=$('#manager-requests');
const managerSubmit=$('#manager-submit') as HTMLButtonElement;
let managerCode='';

function renderManagerRequests(items: any[]){
 managerRequests.replaceChildren();
 if(!items.length){
  const empty=document.createElement('p');
  empty.className='manager-empty';
  empty.textContent='Noch keine Druckanfragen vorhanden.';
  managerRequests.append(empty);
  return;
 }
 items.forEach(item=>{
  const card=document.createElement('article');
  card.className='manager-request-card';
  const heading=document.createElement('div');
  heading.className='manager-request-heading';
  const title=document.createElement('h4');
  title.textContent=item.name||'Unbekannter Kunde';
  const date=document.createElement('time');
  date.textContent=item.createdAt?new Date(item.createdAt).toLocaleString('de-DE'):'Datum unbekannt';
  heading.append(title,date);
  const emailLink=document.createElement('a');
  emailLink.href='mailto:'+String(item.email||'');
  emailLink.textContent=String(item.email||'Keine E-Mail angegeben');
  const details=document.createElement('p');
  details.textContent='Material: '+(item.material||'—')+' · Farbe: '+(item.color||'—')+' · Menge: '+(item.quantity??'—');
  const description=document.createElement('p');
  description.className='manager-request-description';
  description.textContent=item.description||'Keine Beschreibung';
  card.append(heading,emailLink,details,description);
  if(item.fileName){
   const download=document.createElement('button');
   download.className='manager-download';
   download.type='button';
   download.textContent='Datei herunterladen: '+item.fileName+' ↗';
   download.addEventListener('click',async()=>{
    download.disabled=true;
    try{
     const response=await api.post('/api/manager/file',{code:managerCode,id:item.id});
     const binary=atob(response.data.fileContent);
     const bytes=new Uint8Array(binary.length);
     for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);
     const url=URL.createObjectURL(new Blob([bytes],{type:response.data.fileType||'application/octet-stream'}));
     const link=document.createElement('a');link.href=url;link.download=response.data.fileName||'3d-druck-datei';document.body.append(link);link.click();link.remove();window.setTimeout(()=>URL.revokeObjectURL(url),1000);
    }catch(err){console.warn('manager file download failed',err);message('Die Datei konnte nicht geladen werden. Bitte erneut anmelden.')}
    finally{download.disabled=false}
   });
   card.append(download);
  }else{
   const noFile=document.createElement('small');
   noFile.className='manager-no-file';
   noFile.textContent='Keine Datei hochgeladen';
   card.append(noFile);
  }
  managerRequests.append(card);
 });
}

async function loadManagerRequests(){
 const response=await api.post('/api/manager/requests',{code:managerCode});
 const items=response.data?.requests;
 if(!Array.isArray(items))throw new Error('Ungültige Serverantwort');
 renderManagerRequests(items);
 managerPanel.hidden=false;
 managerStatus.textContent=items.length+' Anfrage(n) geladen.';
}

$('#manager-open').addEventListener('click',event=>{
 event.preventDefault();
 managerDialog.showModal();
 managerCodeInput.focus();
});
$('#manager-close').addEventListener('click',()=>managerDialog.close());
managerDialog.addEventListener('close',()=>{
 managerCode='';
 managerCodeInput.value='';
 managerLogin.hidden=false;
 managerPanel.hidden=true;
 managerRequests.replaceChildren();
 managerStatus.textContent='';
});
managerLogin.addEventListener('submit',async event=>{
 event.preventDefault();
 managerCode=managerCodeInput.value;
 managerSubmit.disabled=true;
 managerSubmit.textContent='Wird geprüft …';
 managerStatus.textContent='Zugang wird geprüft …';
 try{
  await loadManagerRequests();
  managerLogin.hidden=true;
 }catch(err){
  managerCode='';
  managerStatus.textContent='Zugang fehlgeschlagen oder Anfragen konnten nicht geladen werden. Bitte prüfe den Code und versuche es erneut.';
  managerPanel.hidden=true;
 }finally{
  managerSubmit.disabled=false;
  managerSubmit.textContent='Manager öffnen ↗';
 }
});
$('#manager-refresh').addEventListener('click',async()=>{
 const button=$('#manager-refresh') as HTMLButtonElement;
 button.disabled=true;
 managerStatus.textContent='Anfragen werden aktualisiert …';
 try{await loadManagerRequests()}
 catch{managerStatus.textContent='Aktualisieren fehlgeschlagen. Bitte melde dich erneut an.';managerCode='';managerLogin.hidden=false;managerPanel.hidden=true;managerCodeInput.focus()}
 finally{button.disabled=false}
});
