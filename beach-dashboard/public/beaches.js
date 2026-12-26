/* Beaches in the report. "face" is roughly the compass direction the beach looks out to sea, used to say whether
   the wind is onshore or offshore. "sea" is a point in open water for waves and water temperature, where the beach
   itself would pick up the wrong side of the peninsula. "flags": Shark Spotters work here ("summer": part of the year). */
window.BEACHES=[
 {id:'muizenberg',name:'Muizenberg',area:'False Bay',lat:-34.108,lon:18.470,sea:[-34.120,18.490],face:155,flags:'all',ask:/muizenberg|surfers.? corner/},
 {id:'stjames',name:'St James and Kalk Bay',area:'False Bay',lat:-34.119,lon:18.459,face:110,flags:'all',ask:/st\.? james|saint james|kalk bay/},
 {id:'fishhoek',name:'Fish Hoek',area:'False Bay',lat:-34.137,lon:18.436,sea:[-34.140,18.480],face:110,flags:'all',ask:/fish ?h(oe|oo|u)k/},
 {id:'boulders',name:'Boulders',area:'False Bay',lat:-34.197,lon:18.452,sea:[-34.190,18.500],face:80,ask:/boulders|simon.?s ?town/},
 {id:'strandfontein',name:'Strandfontein',area:'False Bay',lat:-34.087,lon:18.553,face:190,ask:/strandfontein/},
 {id:'monwabisi',name:'Monwabisi',area:'False Bay',lat:-34.073,lon:18.689,face:200,flags:'summer',ask:/monwabisi/},
 {id:'strand',name:'Strand',area:'False Bay',lat:-34.117,lon:18.823,face:235,ask:/\bstrand\b/},
 {id:'gordonsbay',name:'Gordon\'s Bay',area:'False Bay',lat:-34.157,lon:18.866,face:280,ask:/gordon.?s? bay|bikini/},
 {id:'bigbay',name:'Big Bay, Blouberg',area:'Atlantic side',lat:-33.794,lon:18.456,face:245,ask:/big bay|bl(ou|oo|au|ow)berg|table ?view/},
 {id:'campsbay',name:'Camps Bay',area:'Atlantic side',lat:-33.951,lon:18.376,face:270,ask:/camp.?s? bay/},
 {id:'clifton',name:'Clifton',area:'Atlantic side',lat:-33.938,lon:18.375,face:285,ask:/clifton/},
 {id:'houtbay',name:'Hout Bay',area:'Atlantic side',lat:-34.050,lon:18.358,face:195,ask:/h(ou|oa|ow)t bay/},
 {id:'kommetjie',name:'Kommetjie, Long Beach',area:'Atlantic side',lat:-34.137,lon:18.331,face:290,ask:/kom+et?.?(jie|kie|chie|key)|long beach/},
 {id:'llandudno',name:'Llandudno',area:'Atlantic side',lat:-34.008,lon:18.341,face:270,ask:/l+andud?no/},
 {id:'melkbos',name:'Melkbosstrand',area:'Atlantic side',lat:-33.725,lon:18.440,face:250,ask:/melkbos/},
 {id:'noordhoek',name:'Noordhoek',area:'Atlantic side',lat:-34.108,lon:18.352,face:255,flags:'summer',ask:/n(oo|oor|or)d? ?h(oe|oo|u)k/},
 {id:'scarborough',name:'Scarborough',area:'Atlantic side',lat:-34.200,lon:18.371,face:230,ask:/scarborough/}
];
