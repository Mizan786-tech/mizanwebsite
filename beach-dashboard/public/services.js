/* City services, copied from the Ward 60 notice (Cllr Aslam Richards), December 2026.
   "ask" is the pattern that picks an issue from a spoken question; the first match wins. */
window.SERVICES={
 source:'From the Ward 60 notice signed by Cllr Aslam Richards; 107 is from the City\'s emergency page. Times are the City\'s targets.',
 site:'https://www.capetown.gov.za/ServiceRequests',
 contacts:{
  city:{name:'City of Cape Town call centre',num:'0860 103 089'},
  emergency:{name:'Emergency services',num:'021 480 7700',note:'From a landline, call 107.'},
  water:{name:'Water and Sanitation WhatsApp',num:'060 018 1505',wa:'27600181505'},
  power:{name:'Electricity WhatsApp',num:'060 018 1505',wa:'27600181505'}},
 groups:[
  {name:'Electricity and streetlights',contact:'power',items:[
   {name:'All streetlights out',time:'48 hours',ask:/(all|every|whole|entire|many|both).*(street ?lights?|street lamps?)|street ?lights (are |is )?(all )?(out|off)/},
   {name:'Single streetlight',time:'14 days',ask:/street ?lights?|street lamps?|lamp ?posts?/},
   {name:'No power meter',say:'no power',time:'3 to 72 hours',ask:/(no|without) (power|electricity|lights)|(power|electricity|lights)( is| are|'s| has| went| gone)* (out|off|down|gone|tripped)|(power|electricity) (cut|failure|outage|fault|meter|problem)|outage|prepaid meter/},
   {name:'Reconnection',time:'6 hours',ask:/re-?connect/}]},
  {name:'Urban waste',contact:'city',items:[
   {name:'Illegal dumping',time:'20 days',ask:/dump(ing|ed)|rubbish|litter/},
   {name:'Stolen bin',time:'14 days',ask:/(stolen|missing|lost|stole|took|gone|new).*\bbins?\b|\bbins?\b.*(stolen|missing|lost|gone)/}]},
  {name:'Water and sanitation',contact:'water',items:[
   {name:'No water',time:'2 working days',ask:/(no|without|don't have|have no) (any )?(running )?water|water( is|'s| has| went| been)* (off|out|cut|gone)|water (cut|outage)/},
   {name:'Leak at meter',time:'2 working days',ask:/leak/},
   {name:'Water meter damage',time:'2 working days',ask:/(damaged?|broken|cracked).*meter|meter.*(damaged?|broken|cracked)/},
   {name:'Stolen meter',time:'2 days',ask:/(stolen|stole|missing).*meter|meter.*(stolen|missing)/},
   {name:'Reinstatement',time:'6 to 9 months',ask:/reinstate/},
   {name:'Water running to waste',time:'5 days',ask:/burst|running to waste|(wasting|wasted) water|water.*(wasting|running|gushing|flowing)/},
   {name:'Missing sewer cover',time:'5 days',ask:/sewer|sewage|manhole|drain cover/}]},
  {name:'City parks',contact:'city',items:[
   {name:'Tree trimming around street lights',time:'14 days',ask:/\b(tree|branch).*lights?|lights?.*\b(tree|branch)/,first:true},
   {name:'Tree trimming',time:'110 days',ask:/(trim|cut|prune|overgrown|overhanging|fallen).*\b(tree|branch)|\b(tree|branch).*(trim|cut|prun|overgrown|overhanging|fallen)/}]}]};
/* The Emergency page: [name, number, note]. Centres are from the SANRAL poster "Did you know"; checked 27 December 2026. */
window.EMERGENCY={
 top:[['Any emergency','112','Free from any cellphone'],['Cape Town','021 480 7700','From a landline: 107']],
 centres:[['Cape Town Metro','021 480 7700'],['Cape Winelands','023 346 6000'],['Central Karoo','023 449 8000'],['Garden Route','044 805 5071'],['Overberg','028 212 9111'],['West Coast','022 433 8700']],
 more:[['Sea rescue (NSRI)','087 094 9774','Someone in trouble in the water'],['Ambulance','10177'],['Police','10111'],['Mountain rescue','021 937 0300','Wilderness Search and Rescue'],['Poisons helpline','0861 555 777']],
 source:'Crash steps, marker boards and emergency centres are from SANRAL\'s posters. Other numbers are from the Western Cape Government. The poster says six metres for the triangle; the road traffic regulations say at least 45, so that is what this page shows. This page opens without internet, but calls need signal. Checked 27 December 2026.'};
