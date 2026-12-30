// Parte 2: Once minutos (final). N narrador, T Tomás, L Lucía, M Clara (esposa), C Clara (niña)
const EP={n:2,intro:.25,outro:3.6,lines:[
 {s:'entra',w:'N',x:'Esta niña entró a un taller… y le cambió la vida a un hombre.',gap:.55},
 {s:'pide',w:'C',x:'«¿Puede arreglarlo? Mi mamá dice que no tiene remedio.»',gap:.5},
 {s:'nombre',w:'T',x:'«Casi todo tiene remedio. ¿Cómo te llamas?»',gap:.5},
 {s:'clara',w:'C',x:'«Clara.»',rate:.82,gap:.95},
 {s:'igual',w:'N',x:'Igual que su esposa.',rate:.95,gap:1.0},
 {s:'puerta',w:'N',x:'Y en la puerta estaba su hija, después de cuatro años.',gap:.9},
 {s:'cajon',w:'N',x:'Entonces, la niña abrió el cajón.',gap:.5},
 {s:'encuentra',w:'C',x:'«Mamá, aquí dice: Para Clara. ¡Es para mí!»',gap:.6},
 {s:'letra',w:'N',x:'Lucía reconoció la letra de su papá… y la fecha de esa noche.',rate:.96,gap:.75},
 {s:'nota',w:'T',x:'«Ya funciona, mi amor. Espérame.»',rate:.92,gap:1.1},
 {s:'pregunta',w:'L',x:'«Estabas arreglándolo para ella…',gap:.35},
 {s:'pregunta',w:'L',x:'¿Por qué no me lo dijiste?»',gap:.8},
 {s:'respuesta',w:'T',x:'«Porque igual llegué tarde, hija.»',rate:.9,gap:1.1},
 {s:'abrazo',w:'N',x:'Y ella lo abrazó, como no lo abrazaba desde niña.',rate:.95,gap:1.5},
 {s:'cuerda',w:'N',x:'Clara le dio cuerda al reloj:',gap:.75},
 {s:'vivo',w:'C',x:'«¡Está vivo!»',gap:1.1},
 {s:'mesa',w:'N',x:'Ese domingo, Tomás sirvió tres tazas. Ninguna se enfrió.',gap:.8},
 {s:'enfrente',w:'N',x:'Y la silla de enfrente… ya no estaba vacía.',rate:.95,gap:1.3}]};
if(typeof require!=='undefined'){let v=null;try{v=require('./voz.js')}catch(e){}module.exports=require('../guion.js')(EP,v)}else armar(EP,typeof VOZ!=='undefined'?VOZ:null);
