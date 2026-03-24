/*Animación para menu en pantalla pequeña*/
$(document).ready(main);/*ejecutar funcon main cuando el documento cargue
*/
var contador =1;
function main (){
    $('.menu_bar').click(function(){
        if (contador == 1){
            $('nav').animate({
                left: '0'
            });
            contador=0;
        } else {
            contador =1;
            $('nav').animate({
                left: '-100%'
            });
        }
    }); 
/*Mostrar y ocultar submenus*/
    $('.sub_menu').click(function(){
        $(this).children('.children').slideToggle();
    });
}
//-- document : trabaja sobre el archivo actual HTML
//-- getElementById : llame elemento por su ID
//-- innerHTML : se refiere al contenido entre las comillas
//-- style.colo : Se refeiere al cambio de el estilo color
function IdiomaIngles(){ 
    document.getElementById("textoen1").innerHTML= "Welcome to your web server where you will get to know one of the most complex instruments to interpret, which is also a joy to listen to.";
    document.getElementById("textoen2").innerHTML= "";
}
function IdiomaInglesp1(){
    document.getElementById("textoen2").innerHTML= "";
    document.getElementById("textoen3").innerHTML= "HOW TO MAKE A HANDMADE ACOUSTIC VIOLIN."; 
    document.getElementById("textoen4").innerHTML= "They say that to build an acoustic violin by hand, a luthier needs approximately 200 hours of work. Although the calculation is quite accurate, the truth is that this time varies depending on many factors. <br>  The manufacturing of an acoustic violin is done in phases and specific techniques are employed. Although nowadays luthiers can have their work facilitated by some machines, essentially the process is the same as those used during the golden age of European violin making, by luthiers such as Antonio Stradivari, Andrea Guarneri, Nicolò Amati, Jacob Stainer, the Tielke family, or the Klotz family, among many others";
    document.getElementById("textoen5").innerHTML= "ARTISAN HANDCRAFTED ACOUSTIC VIOLIN";
    document.getElementById("textoen6").innerHTML= "Next, we will see what an artisanal acoustic violin known as a luthier violin is, and we will explain, in a simplified manner, the steps or phases involved in building a violin.";
    document.getElementById("textoen7").innerHTML= "WHAT IS AN ACOUSTIC VIOLIN";
    document.getElementById("textoen8").innerHTML= "Instruments can be acoustic or electronic. Basically, both types of instruments are played the same way, although their key difference can cause some variations in technique. However, this key difference is not the design of the instrument, but rather the way the sound is propagated. In fact, the difference in design is due to this characteristic: <br>    Acoustic instruments require a resonating chamber to project the sound, while electronic instruments require electronic components to project their sound, sometimes even to produce it. <br>    In the case of acoustic violins, the resonating chamber is essential for achieving a powerful and beautiful sound. Factors such as the design of the chamber, the design of the F-holes, the type of wood, and the thickness and calibration of the wood all influence the projected sound. <br>    On the other hand, electric violins, although they have strings that are played with a bow, produce their sound through an amplifier, which replaces the resonating chamber with a solid or imitation body, allowing the luthier to shape it as desired, whether it be more classical or more innovative.";
    document.getElementById("textoen9").innerHTML= "WHAT IS AN ARTISANAL VIOLIN";
    document.getElementById("textoen10").innerHTML= "Practically, 90% of a violin can be made mechanically. Cutting the wood, calibrating the plates, or varnishing the instrument, among other things, can be done with minimal contact with the raw material.<br> But when we talk about handmade violins, we refer to an instrument made entirely by hand, without machines that replace the work of the luthier. Obviously, today's luthiers use advanced tools to speed up the work and improve the results, but those machines never replace them.";
    document.getElementById("textoen11").innerHTML= "To observe the difference between the electric and acoustic violin, <b> click </b> on the following image.";
}
//-- Funcion para cambiar la foto a otra diferente
function cambiarfoto(){
    document.getElementById("foto").src="imagenes/violacust.png"; //--llamado de la imagen
}
//-- alternar de imagenes
function intercambiarfoto(){
    var foto = document.getElementById("fotoacel");
    if (foto.src.match("violacust.png")){ //-- condicional, si, corresponde a imagen
        foto.src = "imagenes/violelectr.png";
    } else {
        foto.src = "imagenes/violacust.png";
    }
}
//-- vuelve 
function preguntaemer (){
    var brazo=prompt("¿Cuánto mide tu brazo desde el hombro hasta el centro de la palma de tu mano en centímetros?");
    if(brazo<15){
        document.getElementById("butum").innerHTML="El violin que debe seleccionar debe ser de la talla 4/4";
    } if (16<brazo<20) {
        document.getElementById("butum").innerHTML="El violin que debe seleccionar debe ser de la talla 3/4";
    } else {
        document.getElementById("butum").innerHTML="El violin que debe seleccionar debe ser de la talla 1/2";
    }
}
//Función para cambiar el párrafo posterior al mapa interactivo para contener información sobre el primer punto.
function Punto1() {
	document.getElementById("Info").innerHTML = '<h2>Amati</h2><img class="imgM" src="imagenes/amativiol.png" alt="punto uno"><br><span>Violín por Nicolo Amati, Cremona, 1654, «Brookings». Fuente Library of Congress, Music Division</span><br><br>Andrea Amati, nacido en Cremona, Italia, en el año 1505, es considerado como el padre del violín, en su forma actual. Sus precedentes, las violas da Braccio y los rabeles, eran instrumentos mucho más sencillos y rudimentarios.<br>Este maestro italiano fue instruido por su padre en el arte de la construcción de rabeles, pero su intuición y destreza, junto con las más que probables necesidades de intentar otras sonoridades, le llevaron al diseño de un instrumento mucho más avanzado y perfecto, el violín.<br> La música de esa época, el Renacimiento, se tocaba principalmente en iglesias, recintos de gran sonoridad, por grupos de músicos más o menos numerosos. La sonoridad requerida no exigía demasiada potencia, pero sí un excelente timbre y ello queda de manifiesto en el carácter de estos primitivos violines, de sonido de gran calidad y dulzura pero algo escasos de potencia.<br> Este nuevo instrumento es aceptado rápidamente por los músicos y enseguida surge una importante dinastía de constructores, la familia Amati, que perduró durante más de 100 años. Ellos proporcionaron a los músicos una ingente cantidad de violines durante varias generaciones. <br> Un giro en el estilo de construcción surge con la aparición del concierto “grosso”, a finales del siglo XVI. La introducción de la figura de un solista o concertino en el grupo requiere otro tipo de sonoridad, más potente y más brillante. Los hijos de Andrea Amati, Antonio y Girolamo, alumnos y sucesores, aportaron importantes innovaciones, ya en los comienzos del siglo XVII. Pero el más destacado de la familia, por su transcendencia, fue Nicolò Amati, que nació en 1596 y murió en 1684. Fue el último de la saga y ya diseñó un formato de violín mucho más vigoroso. La música del barroco, con grandes compositores de partituras con solistas, exigía a los violines un sonido potente y timbrado y Nicolás Amati consiguió ese resultado. Hoy todavía se utiliza sus instrumentos por muchos concertinos. Además tuvo un alumno que marcó el cambio más transcendental de la historia de la lutheria: Antonio Stradivari.';
	document.getElementById("Info").scrollIntoView();
}
//Función para cambiar el párrafo posterior al mapa interactivo para contener información sobre el segundo punto.
function Punto2() {
	document.getElementById("Info").innerHTML = '<h2>Stradivari</h2><img class="imgM" src="imagenes/stradivariviol.png" alt="punto dos"><br><span>Violín por Antonio Stradivari, «The Antonius» Cremona, 1711, Fuente Metropolitan Museum of Art</span><br><br>Antonio Stradivari nació en Cremona en el año 1644 y pronto entró en el taller de Nicolás Amati, probablemente como tallista. Su interés por la construcción de instrumentos enseguida le introdujo en el arte de la lutheria. Su privilegiada mente y sus aspiraciones en busca de una nueva sonoridad le hicieron alcanzar su plenitud a finales del siglo XVII, mostrando una tremenda evolución desde la muerte de su maestro hasta el año 1700, fecha de inicio de su mejor y más prolífica etapa como constructor. Los instrumentos deAntonio Stradivari, ya en plena vigencia la música del barroco, con su asombrosa sonoridad, fueron rápidamente solicitados por solistas, reyes y nobles, que se rindieron ante este nuevo mundo de sonidos. Su popularidad y larga vida le permitieron construir un gran número de violines, violas y violonchelos que hoy circulan por las salas de concierto de todo el mundo en manos de los más importantes concertistas. Su estilo fue rápidamente asimilado por muchos luthiers italianos de la época, y ello dio lugar al nacimiento de la importantísima escuela cremonense del siglo XVIII. Sus instrumentos son referentes indiscutibles.  ';
	document.getElementById("Info").scrollIntoView();
}

//Función para cambiar el párrafo posterior al mapa interactivo para contener información sobre el tercer punto.
function Punto3() {
	document.getElementById("Info").innerHTML = '<h2>Guarneri</h2><img class="imgM" src="imagenes/guarnetiviol.png" alt="punto tres"><br><span>Violín por Guarneri del Gesù, «Doyen» Cremona, 1744, Fuente The Henry Ford Collection</span><br><br>Cabe destacar la figura de un luthier procedente de otra importante familia de constructores de la ciudad de Cremona, los Guarneri: Giuseppe Guarneri, del Gesù. Nacido en 1698, fue nieto, hijo y alumno de sus predecesores.<br>    Giupseppe Guarneri del Gesù vuelve a introducir cambios muy importantes en el estilo de sus violines. Inconformista y ambicioso, entiende que se aproximan tiempos nuevos en los estilos musicales y apuesta por un nuevo formato, que dota a sus violines una potencia nueva y sorprendente, y que es muy bien recibida, años más tarde, por infinidad de importantes músicos. Hoy día, sus violines disputan la hegemonía de los preferidos por los concertistas con los mismos violines de Antonio Stradivari. Y, con la aparición de las grandes salas de conciertos que surgen cuando el Romanticismo aparece con fuerza, ya es indiscutible su enorme proyección, junto a Stradivarius.<br> Incluso, nos atrevemos a afirmar que fue tal la influencia del estilo de Giuseppe Guarneri del Gesù que su modelo transcendió, a finales del siglo XVIII, hasta el mismo corazón de Francia, y en Paris se abrazó su modelo para configurar la importante escuela francesa de luthiers del siglo XIX.';
	document.getElementById("Info").scrollIntoView();
}

//Función para cambiar el párrafo posterior al mapa interactivo para contener información sobre el cuarto punto.
function Punto4() {
	document.getElementById("Info").innerHTML = '<h2>Vuillaume</h2><img class="imgM" src="imagenes/vuillviol.png" alt="punto cuatro"><br><span>Violín por Jean Baptiste Vuillaume,  Fuente Library of Congress, Music Division</span><br><br>El máximo representante de la escuela francesa, Jean Baptiste Vuillaume, nacido en 1798, empleó con asiduidad los dos modelos, tanto el Stradivarius como el Guarnerius, aunque en el estilo, del que hablaremos posteriormente, queda de manifiesto la gran influencia de éste último. Y no solo él. Centenares de constructores de los siglos XIX y XX han adoptado sus métodos para sus obras. Fabricante de más de 3.000 instrumentos, casi todos numerados, y un excelente comerciante, Vuillaume también fue un inventor talentoso, como lo demuestra su investigación en colaboración con el experto en acústica Félix Savart. Como innovador, desarrolló muchos instrumentos y mecanismos nuevos, sobre todo una gran viola a la que llamó "contralto", y el Octobass de tres cuerdas (1849-51),[9] un enorme contrabajo triple de 3,48 metros de altura.<br>    También creó el arco de acero hueco[10] (particularmente apreciado por Charles de Bériot, entre otros), y el arco "auto-repeinado". Para este último, el pelo comprado en mangos preparados podía ser insertado por el jugador en el tiempo que tarda en cambiar una cuerda, y era apretado o aflojado por un simple mecanismo dentro de la rana. La rana en sí estaba fijada al palo, y el equilibrio del arco permanecía constante cuando el cabello se estiraba con el uso.<br> También diseñó una rana de bordes redondos montada a la culata por medio de una pista empotrada, que alentó a sus fabricantes de arcos a usar; otros detalles de la artesanía, sin embargo, permiten identificar al fabricante real de muchos arcos Vuillaume. Los lazos están estampados, a menudo con bastante tenueza, ya sea "vuillaume à paris" o "j.b. vuillaume".<br> Otras innovaciones incluyen la inserción de Stanhopes en el ojo de las ranas de sus arcos, una especie de mudo (la pédale sourdine) y varias máquinas, incluida una para fabricar cuerdas de tripa de grosor perfectamente igual.';
	document.getElementById("Info").scrollIntoView();
}