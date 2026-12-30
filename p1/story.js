// Parte 1: Dos tazas. N narrador, T Tomás, L Lucía, M Clara (esposa), C Clara (niña)
const EP={n:1,intro:.25,outro:3,lines:[
 {s:'tazas',w:'N',x:'Todas las mañanas, este hombre sirve dos cafés.',gap:.45},
 {s:'silla',w:'N',x:'Uno es para él.',gap:.3},
 {s:'silla',w:'N',x:'El otro… se enfría frente a una silla vacía.',rate:.96,gap:.95},
 {s:'foto',w:'N',x:'Su esposa, Clara, murió hace cuatro años.',rate:.96,gap:.7},
 {s:'telefono',w:'N',x:'Y su hija no le habla desde esa noche.',rate:.96,gap:.7},
 {s:'hospital',w:'L',x:'«¡Mamá preguntó por ti toda la noche! ¿Dónde estabas?»',gap:.75},
 {s:'silencio',w:'N',x:'Tomás no contestó. Solo bajó la mirada.',rate:.96,gap:.8},
 {s:'cajon',w:'N',x:'Pero guardó la verdad en un cajón.',gap:.9},
 {s:'pedido',w:'N',x:'Esa noche, Clara le pidió algo:',gap:.25},
 {s:'pedido',w:'M',x:'«Quisiera oír el reloj de mi papá… una vez más.»',rate:.93,gap:.85},
 {s:'parado',w:'N',x:'Llevaba veinte años parado.',gap:.55},
 {s:'taller',w:'N',x:'Tomás corrió a su taller…',gap:.3},
 {s:'arregla',w:'N',x:'y lo arregló con las manos temblando.',gap:.85},
 {s:'corre',w:'N',x:'Volvió corriendo, con el reloj en el pecho.',gap:.6},
 {s:'tarde',w:'N',x:'Llegó once minutos tarde.',rate:.9,lead:.5,gap:1.9},
 {s:'secreto',w:'N',x:'Nunca se lo dijo a nadie.',rate:.95,gap:.6},
 {s:'luz',w:'N',x:'Solo deja la luz prendida, por si su hija vuelve.',rate:.95,gap:.95},
 {s:'campana',w:'N',x:'Hasta que una tarde… alguien abrió la puerta.',gap:1.05}]};
if(typeof require!=='undefined'){let v=null;try{v=require('./voz.js')}catch(e){}module.exports=require('../guion.js')(EP,v)}else armar(EP,typeof VOZ!=='undefined'?VOZ:null);
