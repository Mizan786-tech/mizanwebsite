/* Beaches in the report. "face" is roughly the compass direction the beach looks out to sea, used to say whether
   the wind is onshore or offshore. "sea" is a point in open water for waves and water temperature, where the beach
   itself would pick up the wrong side of the peninsula. "flags": Shark Spotters work here ("summer": part of the year).
   "go": the name handed to Google Maps and Waze. "roads": the usual way there. "chappies": Chapman's Peak Drive is an option.
   "water": the City's codes for the places it tests here (beachalerts.capetown.gov.za/api/beaches). */
window.BEACHES=[
 {id:'muizenberg',water:['CS34','CS16'],go:'Muizenberg Beach, Cape Town',roads:'M5, or M3 and then Main Road',name:'Muizenberg',area:'False Bay',lat:-34.108,lon:18.470,sea:[-34.120,18.490],face:155,flags:'all',ask:/muizenberg|surfers.? corner/},
 {id:'stjames',water:['CS04','CS44','CS03','CS02'],go:'St James Tidal Pool, Cape Town',roads:'M5 or M3, then Main Road through Muizenberg',name:'St James and Kalk Bay',area:'False Bay',lat:-34.119,lon:18.459,face:110,flags:'all',ask:/st\.? james|saint james|kalk bay/},
 {id:'fishhoek',water:['CS41','CS35'],go:'Fish Hoek Beach, Cape Town',roads:'M3, then Ou Kaapse Weg, or Main Road through Kalk Bay',name:'Fish Hoek',area:'False Bay',lat:-34.137,lon:18.436,sea:[-34.140,18.480],face:110,flags:'all',ask:/fish ?h(oe|oo|u)k/},
 {id:'boulders',water:['XCS32'],go:'Boulders Beach, Simon\'s Town',roads:'M3, then Main Road through Fish Hoek and Simon\'s Town',name:'Boulders',area:'False Bay',lat:-34.197,lon:18.452,sea:[-34.190,18.500],face:80,ask:/boulders|simon.?s ?town/},
 {id:'strandfontein',water:['CS45','CS17'],go:'Strandfontein Pavilion, Cape Town',roads:'Strandfontein Road (M17) or Baden Powell Drive',name:'Strandfontein',area:'False Bay',lat:-34.087,lon:18.553,face:190,ask:/strandfontein/},
 {id:'monwabisi',water:['XCS30','XCS18'],go:'Monwabisi Beach, Cape Town',roads:'N2, then Baden Powell Drive',name:'Monwabisi',area:'False Bay',lat:-34.073,lon:18.689,face:200,flags:'summer',ask:/monwabisi/},
 {id:'strand',water:['XCS26','XCS34','XCS29'],go:'Strand Beach, Strand',roads:'N2, then Broadway Boulevard',name:'Strand',area:'False Bay',lat:-34.117,lon:18.823,face:235,ask:/\bstrand\b/},
 {id:'gordonsbay',water:['XCS08','CS29','XCS05'],go:'Bikini Beach, Gordon\'s Bay',roads:'N2 past Somerset West',name:'Gordon\'s Bay',area:'False Bay',lat:-34.157,lon:18.866,face:280,ask:/gordon.?s? bay|bikini/},
 {id:'bigbay',water:['XCN12','CN37'],go:'Big Bay Beach, Bloubergstrand',roads:'R27, from the N1 or the city',name:'Big Bay, Blouberg',area:'Atlantic side',lat:-33.794,lon:18.456,face:245,ask:/big bay|bl(ou|oo|au|ow)berg|table ?view/},
 {id:'campsbay',water:['CN41','CN30','CN11','CN12A'],go:'Camps Bay Beach, Cape Town',roads:'through the city, then Kloof Nek or Sea Point',name:'Camps Bay',area:'Atlantic side',lat:-33.951,lon:18.376,face:270,ask:/camp.?s? bay/},
 {id:'clifton',water:['CN09','CN42'],go:'Clifton 4th Beach, Cape Town',roads:'through the city and Sea Point, then Victoria Road',name:'Clifton',area:'Atlantic side',lat:-33.938,lon:18.375,face:285,ask:/clifton/},
 {id:'houtbay',water:['HB13','XCN10'],go:'Hout Bay Beach, Cape Town',roads:'M3, then Constantia Nek',chappies:1,name:'Hout Bay',area:'Atlantic side',lat:-34.050,lon:18.358,face:195,ask:/h(ou|oa|ow)t bay/},
 {id:'kommetjie',water:['XCN02'],go:'Long Beach, Kommetjie',roads:'M3, then Ou Kaapse Weg',chappies:1,name:'Kommetjie, Long Beach',area:'Atlantic side',lat:-34.137,lon:18.331,face:290,ask:/kom+et?.?(jie|kie|chie|key)|long beach/},
 {id:'llandudno',water:['XCN03'],go:'Llandudno Beach, Cape Town',roads:'Victoria Road, from Camps Bay or Hout Bay',name:'Llandudno',area:'Atlantic side',lat:-34.008,lon:18.341,face:270,ask:/l+andud?no/},
 {id:'melkbos',water:['XCN07'],go:'Melkbosstrand Beach, Cape Town',roads:'R27 or N7',name:'Melkbosstrand',area:'Atlantic side',lat:-33.725,lon:18.440,face:250,ask:/melkbos/},
 {id:'noordhoek',water:['CS40'],go:'Noordhoek Beach, Cape Town',roads:'M3, then Ou Kaapse Weg',chappies:1,name:'Noordhoek',area:'Atlantic side',lat:-34.108,lon:18.352,face:255,flags:'summer',ask:/n(oo|oor|or)d? ?h(oe|oo|u)k/},
 {id:'scarborough',water:['XCN11'],go:'Scarborough Beach, Cape Town',roads:'M3 and Ou Kaapse Weg, then through Kommetjie',chappies:1,name:'Scarborough',area:'Atlantic side',lat:-34.200,lon:18.371,face:230,ask:/scarborough/}
];
