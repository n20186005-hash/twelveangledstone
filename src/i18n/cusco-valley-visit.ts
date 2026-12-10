import type { Localized } from "./cusco-places";

type ValleyVisit = {
  focus: Localized;
  preparation: Localized;
  stay: Localized;
  extraRoute: Localized;
  questions: [Localized, Localized][];
};

export const valleyVisit: Partial<Record<string, ValleyVisit>> = {
  "parque-de-la-papa": {
    focus: ["Compare the planting plots with the tubers at the interpretation centre. The terraces show how the crops are grown; the seed collection shows what is kept for future planting.", "Compara las parcelas con los tubérculos del centro de interpretación. Los andenes muestran cómo se cultiva la papa y la colección explica qué se conserva para futuras siembras.", "把田间种植区和解说中心的块茎放在一起看。梯田展示马铃薯怎么种，种子收藏则说明哪些品种会留到下一轮播种。"],
    preparation: ["Bring a warm layer and shoes with grip for the highland paths. Enter the cultivation plots with the community guide and leave the crops in place.", "Lleva una capa de abrigo y calzado con agarre para los senderos de altura. Entra en las parcelas con el guía comunitario y deja los cultivos en su sitio.", "高地步道适合穿防滑鞋、带一件保暖外套。进入田块时跟随社区向导，沿指定路线走。"],
    stay: ["Base yourself in Pisac if the guide is collecting you there in the morning. Choose lodging with a vehicle stop nearby; the ride to the park starts in town.", "Alójate en Písac si el guía te recoge allí por la mañana. Elige un alojamiento cerca de un punto donde pueda parar el vehículo; el traslado al parque empieza en el pueblo.", "如果约在皮萨克镇上晨间接车，住镇内会更方便。选住宿时留意附近能否停车，去公园的接驳从镇上出发。"],
    extraRoute: ["At the seed collection, compare two varieties before returning with your guide to the pickup point.", "En la colección de semillas, compara dos variedades antes de regresar con el guía al punto de recogida.", "在种子收藏区比较两种马铃薯，再随向导返回接送点。"],
    questions: [
      [["Can a taxi drop me off at the fields?", "¿Puede dejarme un taxi en las parcelas?", "出租车能直接送到田地吗？"], ["Give the driver the community meeting point agreed with your guide. The visit may start at a reception area before you go to the plots.", "Da al conductor el punto comunitario acordado con el guía. La visita puede empezar en una zona de recepción antes de ir a las parcelas.", "把向导约定的社区会合点告诉司机。行程可能先在接待点集合，再去田块。"]],
      [["What should I ask about before booking?", "¿Qué conviene preguntar antes de reservar?", "预约时应问清哪些安排？"], ["Ask which community will receive you, which field or seed visits are included, and where and when your ride returns to Pisac.", "Pregunta qué comunidad te recibirá, qué parcelas o colecciones incluye la visita y dónde y cuándo regresa el vehículo a Písac.", "问清接待社区、行程包含哪些田间或种子参观，以及返回皮萨克的上车地点和时间。"]],
    ],
  },
  "museo-inkariy": {
    focus: ["Use the room sequence to compare textiles, ceramics and ritual objects across societies. Pause at the introductory panel in each room so the reconstructed scenes have a time and place.", "Usa el orden de las salas para comparar textiles, cerámica y objetos rituales de distintas sociedades. Lee el panel de entrada de cada sala para situar las escenas reconstruidas en su época y región.", "顺着展厅比较不同社会的织物、陶器和礼仪器物。每进一间先看入口说明，再看复原场景，能把人物和器物放回对应的年代与地区。"],
    preparation: ["Keep your return pickup details with you. Give the galleries enough time before an afternoon stop at an outdoor site.", "Ten a mano los datos de la recogida de regreso. Deja tiempo para recorrer las salas antes de una parada al aire libre por la tarde.", "随身记好回程接车信息。若下午还想去户外遗址，先给室内展厅留足时间。"],
    stay: ["Calca works well for a visit paired with Urqo. Urubamba is a practical base if Yucay is the next stop.", "Calca conviene si combinas la visita con Urqo. Urubamba es una base práctica si la siguiente parada es Yucay.", "若要连游乌尔科，可住卡尔卡。下一站安排尤卡伊，则可考虑把乌鲁班巴作为住宿据点。"],
    extraRoute: ["Before leaving, return to the entrance area and meet your driver at the agreed point on the museum side of the road.", "Antes de salir, vuelve al ingreso y reúnete con el conductor en el punto acordado del lado del museo.", "离馆前回到入口，在公路靠博物馆一侧的约定地点与司机会合。"],
    questions: [
      [["Can I fit the museum into a transfer day?", "¿Puedo incluir el museo en un día de traslados?", "换住宿的当天可以顺路参观吗？"], ["Yes. Plan a stop at the signed museum entrance and allow time for the chronological gallery sequence before continuing along the road.", "Sí. Organiza una parada en el ingreso señalizado y reserva tiempo para recorrer las salas en orden antes de continuar por carretera.", "可以。在有标识的馆门下车，给顺序看完展厅留出时间，再接后面的公路行程。"]],
      [["Should I arrange the onward car before entering?", "¿Conviene coordinar el siguiente vehículo antes de entrar?", "进馆前需要先约好下一段车吗？"], ["Arrange the pickup place and time before going inside, especially if you plan to visit another site the same afternoon.", "Acuerda lugar y hora de recogida antes de entrar, sobre todo si piensas visitar otro lugar esa tarde.", "建议入馆前就约好接车地点与时间，尤其是当天下午还要去别的景点时。"]],
    ],
  },
  urqo: {
    focus: ["Start with the carved rock and follow the line of the adjacent water channel with your eyes. Then step back to see where the enclosures sit in relation to the slope.", "Empieza por la roca labrada y sigue con la vista la línea del canal contiguo. Después retrocede para ver cómo se ubican los recintos respecto de la ladera.", "先看雕凿岩石，再顺着旁边的水道看它的走向。最后退到步道宽处，把围合遗迹和背后山坡一起看。"],
    preparation: ["Wear shoes suitable for dirt and loose stone. Keep the roadside turnoff and your return meeting point saved separately.", "Usa calzado para tierra y piedra suelta. Guarda por separado el desvío de la carretera y el punto de encuentro para el regreso.", "穿能走土路和碎石的鞋。提前把公路岔口与回程会合点分开保存。"],
    stay: ["Stay in Calca to start the side trip from the main square. If you are continuing to Yucay, ask your driver to wait or collect you back at the same agreed point.", "Alójate en Calca para iniciar el desvío desde la plaza mayor. Si continúas hacia Yucay, acuerda con el conductor la espera o la recogida en el mismo punto.", "住卡尔卡可从主广场出发走这条支线。若要接着去尤卡伊，可和司机约好等候或原点接回。"],
    extraRoute: ["On the way back, follow the same unpaved approach to the culture authority sign before rejoining the valley road.", "De regreso, sigue el mismo acceso sin asfaltar hasta el cartel de Cultura antes de retomar la carretera del valle.", "回程沿原未铺装支路返回文化部门指示牌，再接回圣谷主路。"],
    questions: [
      [["Can I go straight from Urqo to Yucay?", "¿Puedo seguir directamente de Urqo a Yucay?", "乌尔科看完可以直接去尤卡伊吗？"], ["Yes with a car arranged for the visit. Return down the unpaved approach first, then continue on the main valley road.", "Sí, con un vehículo coordinado para la visita. Regresa primero por el acceso sin asfaltar y continúa por la carretera principal del valle.", "约好用车即可。先沿支路回到圣谷主路，再往尤卡伊。"]],
      [["Where should I meet the driver after visiting?", "¿Dónde conviene encontrarse con el conductor al salir?", "参观后在哪里和司机会合？"], ["Agree on whether the car will wait near the remains or pick you up at the signed turnoff. Those two points are separated by the unpaved leg.", "Acuerda si el vehículo esperará cerca de los restos o si te recogerá en el desvío señalizado. Entre los dos puntos está el tramo sin asfaltar.", "提前约好司机在遗址附近等候，还是在有指示牌的岔口接你。两处之间还有一段未铺装路。"]],
    ],
  },
  machacancha: {
    focus: ["From the approach, look at how the pavilions and paths follow the river. At reception, ask which pools you can use and which facilities are open that day.", "Desde el acceso, fíjate en cómo los pabellones y senderos siguen el río. En recepción, pregunta qué piscinas puedes usar y qué instalaciones están abiertas ese día.", "从入口看亭馆和步道怎样顺着河岸铺设。到接待处先问当天开放哪些池子和设施，换好衣服再入场。"],
    preparation: ["Pack swimwear, a towel and non-slip sandals. Keep a dry layer for the ride back to Calca.", "Lleva traje de baño, toalla y sandalias antideslizantes. Guarda una prenda seca para el regreso a Calca.", "带泳衣、毛巾和防滑拖鞋，再备一件干衣服，泡完回卡尔卡时换上。"],
    stay: ["Calca is the convenient base for an out-and-back bath visit. Arrange the return before leaving town if you need to catch an onward ride to Yucay.", "Calca es una base práctica para ir y volver de los baños. Acuerda el regreso antes de salir si después debes tomar otro vehículo hacia Yucay.", "往返泡汤适合住卡尔卡。当天还要换车去尤卡伊的话，出镇前先锁定回程。"],
    extraRoute: ["After bathing, leave time to change and meet your ride back to the town centre.", "Después del baño, deja tiempo para cambiarte y reunirte con el conductor que te llevará al centro del pueblo.", "泡完留出换衣时间，在约定地点上车返回卡尔卡镇中心。"],
    questions: [
      [["What should I bring for the baths?", "¿Qué debo llevar para los baños?", "泡汤要带什么？"], ["Bring swimwear, your own towel and sandals with grip. Keep your dry clothes separate from wet items for the return.", "Lleva traje de baño, toalla propia y sandalias con agarre. Separa la ropa seca de lo mojado para el regreso.", "带泳衣、自用毛巾和防滑拖鞋，另备袋子把湿衣物与回程要穿的干衣服分开。"]],
      [["Where should the driver collect us?", "¿Dónde debe recogernos el conductor?", "司机回程在哪里接人？"], ["Use the signed entrance as the meeting point and agree on a pickup time before the driver returns to Calca.", "Usa el acceso señalizado como punto de encuentro y fija la hora antes de que el conductor regrese a Calca.", "把有标识的浴场入口定为会合点，司机回卡尔卡前先约好接车时间。"]],
    ],
  },
  "casa-sayri-tupac": {
    focus: ["Stand on the square side and compare the lower stonework with the adobe above it. Look along the façade for the recessed niches and the way the wall meets Calle San Martín.", "Desde el lado de la plaza, compara la base de piedra con el adobe que queda encima. Busca en la fachada las hornacinas y el encuentro del muro con la calle San Martín.", "站在广场一侧比较下部石基和上方土坯，再顺着立面找凹入的壁龛，留意墙体在圣马丁街口怎样收边。"],
    preparation: ["Plan a brief exterior stop and leave the entrance clear. Follow the posted directions for the courtyard and keep off the walls.", "Planifica una parada breve para ver el exterior y deja libre la entrada. Sigue las indicaciones de acceso al patio y evita subir a los muros.", "可安排一次短停看外观，记得让出入口。进院按现场指引走，别踩墙体。"],
    stay: ["Stay in Yucay to combine the house and terraces on foot. Urubamba also works as a base if you want to join onward transport along the valley road.", "Alójate en Yucay para combinar la casa y los andenes a pie. Urubamba también funciona como base si necesitas continuar por la carretera del valle.", "住尤卡伊可步行串起故居和梯田。若还要沿圣谷主路接下一段车，住乌鲁班巴也方便。"],
    extraRoute: ["Before leaving the square, look back at the stone base from Calle San Martín, then continue on the public route toward the terraces.", "Antes de salir de la plaza, vuelve a mirar el basamento desde la calle San Martín y continúa por el camino público hacia los andenes.", "离开广场前，可从圣马丁街回看墙基，再沿公共通道往梯田方向走。"],
    questions: [
      [["Can I see the house from the square?", "¿Se ve la casa desde la plaza?", "在广场上能看到故居吗？"], ["Yes. Look from the public corner where Plaza Manco II meets Calle San Martín. Use the entrance instructions if you plan to enter the courtyard.", "Sí. Obsérvala desde la esquina pública de la plaza Manco II con la calle San Martín. Si quieres entrar al patio, sigue las indicaciones del acceso.", "可以。曼科二世广场与圣马丁街交角就能看外观。想进院则查看入口指引。"]],
      [["Can I walk from the house to the archaeological terraces?", "¿Puedo ir a pie desde la casa a los andenes arqueológicos?", "从故居可以步行去考古梯田吗？"], ["Yes. The tourism inventory lists a footpath of about 900 metres from the palace area to the terraces.", "Sí. El inventario turístico indica un sendero de unos 900 metros desde el entorno del palacio hasta los andenes.", "可以。旅游资源名录列出从故居附近到梯田约 900 米的步行路线。"]],
    ],
  },
  "andenes-yucay": {
    focus: ["Look across several planting levels from the footpath. Sight along the retaining walls, then look for channels that connect the levels and give the system its agricultural purpose.", "Desde el sendero mira varios niveles de cultivo. Sigue visualmente los muros de contención y busca después los canales que conectan los niveles y explican su función agrícola.", "站在步道上横看几层种植平台，沿着挡墙找连接不同高度的水渠，便能看出梯田怎样服务耕作。"],
    preparation: ["Walk on public paths and give agricultural work priority. Bring shoes with grip, particularly if the dirt path is wet.", "Usa los caminos públicos y da prioridad al trabajo agrícola. Lleva calzado con agarre, sobre todo si el sendero de tierra está húmedo.", "只走公共步道，遇到田间作业先让行。泥路受潮时尤其要穿防滑鞋。"],
    stay: ["Base yourself in Yucay if you want to start on foot from Plaza Manco II. For a day trip from Urubamba, arrange the return at the village rather than partway along the walking route.", "Alójate en Yucay para empezar a pie desde la plaza Manco II. Si vienes por el día desde Urubamba, acuerda el regreso en el pueblo, al terminar el recorrido a pie.", "想从曼科二世广场直接步行出发，可住尤卡伊。若从乌鲁班巴当天往返，把回程接车约在镇上，走完步道再乘车。"],
    extraRoute: ["Return to Plaza Manco II on the public route and meet your onward ride in the village.", "Regresa a la plaza Manco II por el camino público y toma el siguiente traslado en el pueblo.", "沿公共路线返回曼科二世广场，再在镇上接下一段车。"],
    questions: [
      [["Where should a taxi drop me off?", "¿Dónde conviene bajar del taxi?", "出租车停在哪里方便？"], ["Ask for Plaza Manco II near the house of Sayri Túpac, then follow the pedestrian approach into the terrace area.", "Pide bajar en la plaza Manco II cerca de la casa de Sayri Túpac y sigue el acceso peatonal hacia los andenes.", "请司机停曼科二世广场、靠赛里·图帕克故居一侧，再沿步行入口去梯田。"]],
      [["Can I take photos from the terrace walls?", "¿Puedo tomar fotos desde los muros de los andenes?", "可以站到梯田墙顶拍照吗？"], ["Stay on the path. Shoot diagonally across the slope to show the levels without stepping onto walls or planted ground.", "Quédate en el sendero y fotografía en diagonal para mostrar los niveles sin pisar muros ni cultivos.", "留在步道上，斜向拍多个平台，把层次拍出来，同时避开墙顶和种植区。"]],
    ],
  },
};
