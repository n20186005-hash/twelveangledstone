import type { Detail } from "./cusco-details";
import type { Localized, Place } from "./cusco-places";

type ValleyGuide = {
  slug: string;
  name: Localized;
  address: string;
  manager: Place["manager"];
  access: Place["access"];
  kind: Detail[0];
  source: string;
  mapUrl?: string;
  management: Localized;
  tagline: Localized;
  history: Localized;
  arrival: Localized;
  continuation: Localized;
  photo: Localized;
  question: Localized;
  answer: Localized;
};

const inventory = (id: number) => `https://consultasenlinea.mincetur.gob.pe/fichaInventario/index.aspx?cod_ficha=${id}`;

export const valleyGuides: ValleyGuide[] = [
  {
    slug: "parque-de-la-papa",
    name: ["Potato Park", "Parque de la Papa", "皮萨克马铃薯公园"],
    address: "Parque de la Papa, Chawaytire, Pisac, Calca, Cusco",
    manager: "potatoPark",
    access: "separate",
    kind: "nature",
    source: "https://www.peru.travel/es/experiencias/parque-de-la-papa",
    management: ["The participating Quechua communities conserve the crops and organise visits through the Potato Park association.", "Las comunidades quechuas participantes conservan los cultivos y organizan las visitas a través de la asociación del Parque de la Papa.", "参与计划的克丘亚社区通过马铃薯公园协会共同保护作物、组织参观。"],
    tagline: ["Community-run terraces and a seed collection above Pisac", "Andenes comunitarios y un banco de semillas por encima de Pisac", "皮萨克高地的社区梯田与种子库"],
    history: ["The communities conserve native potato varieties through cultivation and a seed bank. On the terraces, notice how individual plots follow the slope and how different plants are kept apart. At the interpretation centre, look at the range of colours and forms of the tubers.", "Las comunidades conservan variedades nativas de papa mediante el cultivo y un banco de semillas. En los andenes, observa cómo las parcelas siguen la ladera y cómo se separan las plantas. En el centro de interpretación, fíjate en los colores y las formas de los tubérculos.", "当地社区通过耕作和种子库保存原生马铃薯品种。在梯田上，可看田块怎样顺着坡势铺开、不同植株怎样分区种植。到解说中心后，再比较块茎的颜色与形状。"],
    arrival: ["Arrange a community visit and pickup in Pisac before leaving town. Ask which community reception point the guide is using for your visit.", "Coordina la visita comunitaria y la recogida en Písac antes de salir del pueblo. Pregunta en qué punto de recepción comunitario os espera el guía.", "离开皮萨克镇前先约社区参观和接送，并向向导问清当天使用的社区接待点。"],
    continuation: ["Start at the reception point, then visit the interpretation centre and the fields with the community guide. Return to Pisac for the road onward to Calca.", "Empieza en el punto de recepción y recorre el centro de interpretación y las parcelas con el guía comunitario. Regresa a Písac para continuar por carretera hacia Calca.", "从接待点出发，随社区向导参观解说中心和田地。结束后回皮萨克镇，再沿公路去卡尔卡。"],
    photo: ["From an authorised field path, frame the terrace edges across the slope. Ask before photographing farmers or the seed collection.", "Desde un sendero autorizado, encuadra los bordes de los andenes a través de la ladera. Pide permiso para fotografiar a agricultores o la colección de semillas.", "在允许通行的田间小路横向拍梯田边缘，拍摄农人或种子收藏前先征得同意。"],
    question: ["Can I visit the park and the Pisac market in one day?", "¿Puedo visitar el parque y el mercado de Písac el mismo día?", "公园和皮萨克市场可以同一天走吗？"],
    answer: ["Yes. Make the booked community visit the main stop and fit the market around your pickup and return in Pisac.", "Sí. Organiza el día alrededor de la visita concertada y deja el mercado para antes de la recogida o después del regreso a Písac.", "可以。以预约好的社区参观为主，把市场放在皮萨克接车之前或回镇之后。"],
  },
  {
    slug: "museo-inkariy",
    name: ["Inkariy Museum", "Museo Inkariy", "印卡里博物馆"],
    address: "Km 53, carretera Cusco–Calca–Urubamba, Calca, Cusco",
    manager: "inkariy",
    access: "museum",
    kind: "museum",
    source: "https://museos.cultura.pe/node/364",
    management: ["Museo Inkariy runs the galleries and visitor reception.", "El Museo Inkariy gestiona las salas y la atención al visitante.", "印卡里博物馆负责展厅管理和游客接待。"],
    tagline: ["A journey through pre-Hispanic Peru in chronological galleries", "Un recorrido por el Perú prehispánico en salas cronológicas", "沿年代展厅认识秘鲁前西班牙时期文化"],
    history: ["The museum presents successive societies from pre-Hispanic Peru through staged scenes and interpretive displays. Compare clothing and ritual objects between rooms to see how geography and chronology change the story.", "El museo presenta distintas sociedades del Perú prehispánico mediante escenas y recursos interpretativos. Compara la vestimenta y los objetos rituales entre salas para ver cómo cambian según la época y la región.", "博物馆用复原场景和解说展示秘鲁前西班牙时期的多个社会。跨展厅比较服饰和礼仪用具，可以看出年代和地域如何改变生活方式。"],
    arrival: ["Use the museum entrance at kilometre 53 on the Cusco–Calca–Urubamba road. Ask the driver to drop you at the signed entrance and arrange your pickup before going inside.", "Usa el ingreso señalizado del kilómetro 53 de la carretera Cusco–Calca–Urubamba. Pide al conductor que te deje en la entrada y acuerda la recogida antes de entrar.", "馆门在库斯科—卡尔卡—乌鲁班巴公路约 53 公里处。请司机在有标识的入口下客，进馆前约好接车。"],
    continuation: ["Follow the galleries in sequence and leave time for the final rooms. After the museum, choose either Urqo for archaeology or Yucay for an easier village walk.", "Sigue el orden de las salas y reserva tiempo para las últimas. Después elige Urqo para ver arqueología o Yucay para un paseo más sencillo.", "按展厅顺序参观，给最后几间留出时间。离馆后可选乌尔科看考古遗址，或去尤卡伊走较轻松的镇内路线。"],
    photo: ["Frame the museum entrance from inside the approach. Ask about photography rules before taking pictures in the galleries.", "Encuadra el ingreso desde el acceso al museo. Consulta las reglas de fotografía antes de tomar imágenes en las salas.", "从馆内入口通道拍馆门，在展厅拍照前先看馆方规定。"],
    question: ["Is this the Inka Museum in central Cusco?", "¿Es el Museo Inka del centro del Cusco?", "它和库斯科老城的印加博物馆是同一处吗？"],
    answer: ["Inkariy is on the Sacred Valley road near Calca. The Museo Inka is a different museum in central Cusco.", "Inkariy está en la carretera del Valle Sagrado cerca de Calca. El Museo Inka es otro museo del centro del Cusco.", "印卡里在卡尔卡附近的圣谷公路上。库斯科老城的印加博物馆是另一座馆。"],
  },
  {
    slug: "urqo",
    name: ["Urqo Archaeological Site", "Sitio Arqueológico de Urqo", "乌尔科考古遗址"],
    address: "Sector Urqo, desvío de la carretera Calca–Urubamba, Calca, Cusco",
    manager: "culture",
    access: "outdoorHeritage",
    kind: "archaeology",
    source: inventory(7643),
    management: ["The Cusco Directorate of Culture administers Urqo. Its sign marks the turn from the main road.", "La Dirección Desconcentrada de Cultura de Cusco administra Urqo. Su cartel identifica el desvío de la carretera.", "乌尔科由秘鲁文化部库斯科地方文化局管理。沿公路走时，可按该部门的指示牌辨认岔口。"],
    tagline: ["Inca waterworks and carved stone beyond Calca", "Obras hidráulicas incas y roca labrada a las afueras de Calca", "卡尔卡镇外的印加水工遗迹与雕凿岩石"],
    history: ["The Inca remains at Urqo include enclosures and a carved rock associated with water. First read the rock and channels together, then look back across the archaeological setting toward the hill.", "Los restos incas de Urqo comprenden recintos y una roca labrada relacionada con el agua. Observa primero la roca junto con los canales y luego mira hacia la ladera que enmarca el conjunto.", "乌尔科保留印加围合建筑及与水有关的雕凿岩石。先把岩石和水道放在一起看，再回望遗址背后的山坡，理解遗迹与地形的关系。"],
    arrival: ["From Calca’s main square, go about 2 km northwest to the cultural authority’s sign. The inventory gives another 2 km on an unpaved track to the remains.", "Desde la plaza mayor de Calca, ve unos 2 km al noroeste hasta el cartel de Cultura. El inventario señala otros 2 km de vía sin asfaltar hasta los restos.", "从卡尔卡主广场向西北约 2 公里到文化部门指示牌，再沿未铺装支路约 2 公里抵达遗址。"],
    continuation: ["Arrange a return pickup before taking the dirt turnoff. Walk the permitted paths by the enclosures and carved rock, then return to the main road for Yucay.", "Acuerda la recogida antes de tomar el desvío de tierra. Recorre los pasos habilitados junto a los recintos y la roca labrada y vuelve a la vía principal para seguir a Yucay.", "驶入土路前约好回程。沿开放路径看围合遗迹和雕凿岩石，再回主路往尤卡伊。"],
    photo: ["Photograph the rock and the adjacent channel from the path so their relationship is visible.", "Fotografía desde el sendero la roca y el canal contiguo para mostrar su relación.", "从步道把岩石和旁边水道拍在同一画面中，交代两者的位置关系。"],
    question: ["Is the roadside turn directly at the ruins?", "¿El desvío de la carretera está junto a las ruinas?", "公路岔口就在遗址门前吗？"],
    answer: ["There is a separate unpaved approach from the turn. Use the archaeological-site destination for the last leg.", "Desde el desvío queda un acceso sin asfaltar. Usa la ubicación del sitio arqueológico para el último tramo.", "岔口之后还有一段未铺装支路，最后一段请选择遗址本体导航。"],
  },
  {
    slug: "machacancha",
    name: ["Machacancha Thermal Baths", "Baños Termales de Machacancha", "马查坎查温泉"],
    address: "Baños Termales de Machacancha, carretera Calca–Lares, Calca, Cusco",
    manager: "calca",
    access: "separate",
    kind: "nature",
    source: "https://turismocalca.com/banos-termales-de-machacancha/",
    management: ["The Provincial Municipality of Calca oversees maintenance of the thermal baths.", "La Municipalidad Provincial de Calca se encarga del mantenimiento de los baños termales.", "卡尔卡省政府负责温泉浴场的维护。"],
    tagline: ["A river-side thermal stop on the road above Calca", "Baños junto al río en la carretera que sube desde Calca", "卡尔卡上山公路旁的河谷温泉"],
    history: ["The pools and pavilions make use of thermal water along a narrow river valley. Look at how the buildings and terraced paths fit along the banks. The municipal maintenance plan covers hot-water systems, lockers, access signs and washrooms.", "Las piscinas y pabellones aprovechan el agua termal en un valle estrecho. Observa cómo los edificios y los caminos escalonados se acomodan a las orillas. El plan municipal de mantenimiento abarca el agua caliente, los casilleros, la señalización y los servicios higiénicos.", "浴池与亭馆利用狭长河谷里的热泉。可沿入口一带观察建筑和台阶怎样顺着河岸布置。市政维护计划涵盖热水系统、储物柜、导向标示及卫生设施。"],
    arrival: ["Arrange a return taxi from Calca and specify the Machacancha baths on the Lares road. Use the signed bath entrance and check the day’s admission at reception.", "Acuerda un taxi de ida y vuelta en Calca y señala los baños de Machacancha en la vía a Lares. Entra por el acceso señalado y consulta el ingreso del día en recepción.", "在卡尔卡约好往返出租车，目的地选拉雷斯公路上的马查坎查浴场。按现场标识到接待处，查看当天入场安排。"],
    continuation: ["Go to reception before choosing a pool. Leave time to change and return to Calca before continuing along the valley.", "Pasa por recepción antes de elegir una piscina. Reserva tiempo para cambiarte y volver a Calca antes de seguir por el valle.", "先到接待处，再选择浴池。留出换衣和返回卡尔卡的时间，再继续当天的河谷行程。"],
    photo: ["Photograph the river-facing buildings from the public approach. Keep bathers out of the frame.", "Fotografía los pabellones junto al río desde el acceso público. Deja a los bañistas fuera del encuadre.", "从对外开放的入口步道拍河边亭馆，避开正在泡汤的游客。"],
    question: ["Can I stop here on a Calca–Yucay bus ride?", "¿Puedo parar aquí en un bus de Calca a Yucay?", "坐卡尔卡去尤卡伊的车能顺路停温泉吗？"],
    answer: ["Treat the baths as a separate out-and-back from Calca. Return to town for the onward valley transfer.", "Organiza los baños como un trayecto de ida y vuelta desde Calca. Regresa al pueblo para tomar el transporte hacia Yucay.", "把浴场安排成从卡尔卡出发的单独往返。泡完回镇上，再接去尤卡伊的车。"],
  },
  {
    slug: "casa-sayri-tupac",
    name: ["House of Sayri Túpac", "Casa de Sayri Túpac", "赛里·图帕克故居"],
    address: "Plaza Manco II y Calle San Martín, Yucay, Urubamba, Cusco",
    manager: "culture",
    access: "outdoorHeritage",
    kind: "archaeology",
    source: "https://aulavirtual.cultura.pe/pluginfile.php/7084/mod_resource/content/1/relaciondemonumentoshistoricos.pdf#page=37",
    mapUrl: "https://www.google.com/maps?cid=13778630942952414549",
    management: ["Peru’s Ministry of Culture records the house at the corner of Plaza Manco II and Calle San Martín as a historic monument under resolution R.J. No. 348-91-INC/J. View the exterior from the public square and follow the directions posted at the entrance for courtyard access.", "El Ministerio de Cultura del Perú registra la casa de la esquina de la plaza Manco II y la calle San Martín como monumento histórico mediante la R.J. N.º 348-91-INC/J. Observa el exterior desde la plaza pública y sigue las indicaciones de la entrada para acceder al patio.", "秘鲁文化部名录载明，曼科二世广场与圣马丁街交角的故居依 R.J. 第 348-91-INC/J 号决议列为历史古迹。可从公共广场看外观，进入院内请按入口指引。"],
    tagline: ["A historic adobe and stone residence on Plaza Manco II", "Residencia histórica de adobe y piedra en la plaza Manco II", "曼科二世广场旁的石基土坯故居"],
    history: ["The house is associated with Sayri Túpac, son of Manco Inca. Look for the transition from the stone base to the earthen walls and the inset niches, details that tell more about the building than its height alone.", "La casa se asocia a Sayri Túpac, hijo de Manco Inca. Observa el paso del basamento de piedra a los muros de tierra y las hornacinas, que explican mejor el edificio que su altura por sí sola.", "故居与曼科印加之子赛里·图帕克有关。可看墙脚石基如何过渡到土坯墙，并留意墙内凹进的壁龛，这两点比墙高更能说明建筑做法。"],
    arrival: ["Get off in Yucay and walk to the corner of Plaza Manco II and Calle San Martín. Start your visit on the public side of the corner.", "Baja en Yucay y camina hasta la esquina de la plaza Manco II con la calle San Martín. Empieza desde el lado público del cruce.", "在尤卡伊下车，步行到曼科二世广场和圣马丁街交角。先从广场公共侧观察外观。"],
    continuation: ["Take in the exterior from the square. Then use the separately marked route to the Yucay terraces if you are continuing on foot.", "Observa el exterior desde la plaza. Si sigues a pie, toma el recorrido señalado hacia los andenes de Yucay.", "先在广场看外观。如果还想步行，可接续前往尤卡伊梯田的独立路线。"],
    photo: ["Take an oblique photo from the public square to show the stone base and earthen wall together.", "Desde la plaza pública, fotografía en diagonal para incluir juntos el basamento de piedra y el muro de tierra.", "从公共广场斜向取景，让墙脚石基和上方土坯墙同时入镜。"],
    question: ["Where do I find the house on the square?", "¿En qué punto de la plaza está la casa?", "沿广场走，到哪个街角找故居？"],
    answer: ["The heritage register places it at the junction with Calle San Martín.", "El registro patrimonial la sitúa en la esquina con la calle San Martín.", "文化遗产名录标注的位置是广场与圣马丁街交角。"],
  },
  {
    slug: "andenes-yucay",
    name: ["Yucay Archaeological Terraces", "Zona Arqueológica de Yucay", "尤卡伊考古梯田"],
    address: "Andenes de Yucay, sendero desde Plaza Manco II, Yucay, Urubamba, Cusco",
    manager: "culture",
    access: "outdoorHeritage",
    kind: "archaeology",
    source: inventory(1779),
    management: ["The Cusco Directorate of Culture administers the archaeological area. The Urubamba and Yucay municipalities have supported conservation work on the terraces and Molinuyoq.", "La Dirección Desconcentrada de Cultura de Cusco administra la zona arqueológica. Los municipios de Urubamba y Yucay han apoyado la conservación de los andenes y Molinuyoq.", "考古区由秘鲁文化部库斯科地方文化局管理。乌鲁班巴省政府和尤卡伊区政府参与了梯田及莫利努约克的保护工作。"],
    tagline: ["Inca agricultural terraces a short walk from Yucay village", "Andenes agrícolas incas a pocos minutos a pie del pueblo de Yucay", "从尤卡伊镇步行可达的印加农业梯田"],
    history: ["The terraces step up the slope behind Yucay. Look for retaining walls that hold the planting levels and for water channels that link them. The surrounding working land gives the ancient infrastructure its modern context.", "Los andenes suben por la ladera detrás de Yucay. Busca los muros de contención que sostienen los niveles de cultivo y los canales que los conectan. Las parcelas en uso permiten entender esa infraestructura en el paisaje actual.", "梯田从尤卡伊镇后方逐级爬上坡地。可看挡墙怎样托住种植平台，水渠怎样把不同层面连起来。周边仍在耕作的田块也帮助理解这些设施在当地农业中的作用。"],
    arrival: ["Start by the house of Sayri Túpac in Yucay. MINCETUR describes a foot approach of about 900 metres and 15 minutes to the archaeological area.", "Empieza junto a la casa de Sayri Túpac en Yucay. MINCETUR describe un acceso peatonal de unos 900 metros y 15 minutos hasta el área arqueológica.", "从镇上的赛里·图帕克故居附近出发。秘鲁旅游资源名录列出的步行接近距离约 900 米，约 15 分钟到考古区。"],
    continuation: ["Follow the public paths between the terraces, keeping off walls and planted ground. Return to the village before the onward transfer to Urubamba.", "Sigue los caminos públicos entre andenes, sin pisar muros ni cultivos. Vuelve al pueblo antes de continuar en vehículo hacia Urubamba.", "沿公共步道看梯田，避开墙顶和耕地。结束后走回镇上，再换乘往乌鲁班巴的车。"],
    photo: ["From a public path, shoot diagonally across the walls to show several terrace levels.", "Desde un sendero público, fotografía en diagonal los muros para mostrar varios niveles de andenes.", "站在公共步道上斜拍石墙，让多层梯田在画面里依次展开。"],
    question: ["Can I pair the terraces with the house in one stop?", "¿Puedo combinar los andenes con la casa en la misma parada?", "故居和梯田可以一起逛吗？"],
    answer: ["Yes. View the house from Plaza Manco II, then walk to the terraces and return to the village for pickup.", "Sí. Mira la casa desde la plaza Manco II, camina a los andenes y regresa al pueblo para la recogida.", "可以。先从曼科二世广场看故居外观，再走去梯田，最后回镇上乘车。"],
  },
];

export const valleyBySlug = new Map(valleyGuides.map((guide) => [guide.slug, guide]));
export const valleyPlaces: Place[] = valleyGuides.map((guide) => ({
  slug: guide.slug,
  name: guide.name,
  address: guide.address,
  mapName: guide.name[1],
  manager: guide.manager,
  access: guide.access,
  area: "day",
  history: guide.history,
  walk: [
    `${guide.arrival[0]} ${guide.continuation[0]}`,
    `${guide.arrival[1]} ${guide.continuation[1]}`,
    guide.arrival[2] + guide.continuation[2],
  ],
  photoTip: guide.photo,
  faqQuestion: guide.question,
  faq: guide.answer,
  source: guide.source,
}));

export function valleyDetail(guide: ValleyGuide): Detail {
  return [guide.kind, guide.tagline, guide.continuation];
}

export const valleyClusters = [
  ["pisac", "pisac-market", "parque-de-la-papa"],
  ["pisac-market", "museo-inkariy", "calca", "casa-sayri-tupac", "andenes-yucay", "urubamba"],
  ["calca", "urqo", "machacancha"],
];

export const valleyManagementSources: Partial<Record<string, string>> = {
  machacancha: "https://www.gob.pe/institucion/municalca/normas-legales/7035841-223-2025-gm-mpc",
  "andenes-yucay": "https://www.gob.pe/institucion/muniurubamba/noticias/1060245-inicio-de-la-ficha-tecnica-para-la-conservacion-de-la-zona-arqueologica-de-yucay-y-el-anexo-de-molinuyoq",
};

export const valleyRoute = {
  title: ["Sacred Valley: Pisac, Calca and Yucay", "Valle Sagrado: Písac, Calca y Yucay", "圣谷周边游览：皮萨克—卡尔卡—尤卡伊"] satisfies Localized,
  publicTransport: [
    "By shared transport: visit the market or archaeological park in Pisac in the morning, stop in Calca, then finish at the house and terraces in Yucay. Confirm that the onward vehicle stops in Yucay before boarding. MINCETUR gives about 25 minutes in the vehicle for Calca to Yucay; allow extra time for the wait.",
    "En transporte compartido: visita el mercado o el parque arqueológico de Písac por la mañana, para en Calca y termina en la casa y los andenes de Yucay. Antes de subir, confirma que el vehículo pare en Yucay. MINCETUR calcula unos 25 minutos de viaje entre Calca y Yucay, a los que se suma la espera.",
    "拼车一日游：上午在皮萨克市场和考古公园中选一处，中午停卡尔卡，下午到尤卡伊看故居和梯田。上车前确认司机会在尤卡伊停靠。官方名录估算卡尔卡到尤卡伊车程约 25 分钟，另留候车时间。",
  ] satisfies Localized,
  privateTransport: [
    "With a driver: combine Pisac Archaeological Park and Museo Inkariy with either Urqo or the Yucay terraces. Make the Potato Park or Machacancha the main stop if you choose either side trip, leaving time for the return to the valley road.",
    "Con conductor: combina el parque arqueológico de Písac y el Museo Inkariy con Urqo o con los andenes de Yucay. Si eliges el Parque de la Papa o Machacancha, haz de esa visita la parada principal y deja tiempo para volver a la carretera del valle.",
    "包车一日游：皮萨克考古公园和印卡里博物馆之后，在乌尔科遗址与尤卡伊梯田中选一处。若想去马铃薯公园或马查坎查温泉，可把支线作为当天主站，留足返回河谷公路的时间。",
  ] satisfies Localized,
  source: inventory(1779),
};
