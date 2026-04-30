function predecir() {
   if (modelo != null) {
     resample_single(canvas, 100, 100, otrocanvas);
     let ctx2 = otrocanvas.getContext("2d");
     let imgData = ctx2.getImageData(0, 0, 100, 100);


     let arr = [];
     let fila = [];


     for (let i = 0; i < imgData.data.length; i += 4) {
       let r = imgData.data[i] / 255;
       let g = imgData.data[i + 1] / 255;
       let b = imgData.data[i + 2] / 255;
       fila.push([r, g, b]);
       if (fila.length === 100) {
         arr.push(fila);
         fila = [];
       }
     }


     let tensor = tf.tensor4d([arr]);
     let resultado = modelo.predict(tensor).dataSync();
     let respuesta = resultado <= 0.5 ? "Cacao Bueno" : "Cacao Malo";


     // Mostramos el resultado
     let resultadoElem = document.getElementById("resultado");
     resultadoElem.innerHTML = respuesta;


     // Limpiamos clases anteriores (por si cambia)
     resultadoElem.classList.remove("bueno", "malo");


     // Añadimos clase correspondiente
     if (respuesta === "Cacao Bueno") {
       resultadoElem.classList.add("bueno");
     } else {
       resultadoElem.classList.add("malo");
     }
   }


   setTimeout(predecir, 150);
 }
 

  