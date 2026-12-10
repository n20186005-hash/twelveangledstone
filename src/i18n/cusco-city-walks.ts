import type { Detail } from "./cusco-details";
import type { Localized, Place } from "./cusco-places";

type WalkRow = [
  slug: string, name: Localized, district: string, manager: Place["manager"],
  kind: Detail[0], start: string, end: string, tagline: Localized,
  history: Localized, photoTip: Localized, source: string,
];

const rows: WalkRow[] = [
  [
    "plaza-santiago", ["Santiago Square", "Plazoleta de Santiago", "圣地亚哥小广场"], "Santiago, Cusco", "santiago", "square", "Avenida Santiago", "Calle Giraldo Ruiz Caro",
    ["A neighbourhood square below the stepped entrance of Santiago church", "Plaza de barrio al pie de la escalinata del templo de Santiago", "圣地亚哥教堂石阶下的社区广场"],
    ["The tower rises to one side of the stone portal. From the lower paving, the offset tower and the raised church forecourt are both easy to read.", "La torre se alza a un lado de la portada de piedra. Desde el pavimento inferior se distinguen la torre lateral y el atrio elevado.", "钟塔立在石雕正门一侧。从广场下层铺地可同时看清偏置的钟塔和抬高的教堂前庭。"],
    ["Frame the church from below its front steps.", "Encuadra el templo desde la parte baja de la escalinata.", "从正面台阶下方取景，把教堂和前庭拍在一起。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/plazas-miradores/AMBIENTE%20URBANO%20PLAZOLETA%20SANTIAGO.pdf#page=1",
  ],
  [
    "plaza-belen", ["Belén Square", "Plazoleta de Belén", "伯利恒小广场"], "Santiago, Cusco", "santiago", "square", "Calle Belén", "Calle Los Ángeles",
    ["A planted square beside the parish church of Belén", "Plaza arbolada junto al templo de Belén", "伯利恒堂区教堂旁的绿荫广场"],
    ["The garden sits below the church frontage. Walk the public perimeter to compare the planted beds with the stone approach to the church.", "El jardín queda al pie de la fachada del templo. Recorre el perímetro público para comparar los parterres con el acceso de piedra.", "花园位于教堂立面下方。沿公共广场边缘走，可以对照花坛和通往教堂的石砌入口。"],
    ["Use the outer garden edge to fit the trees and the church towers in one frame.", "Desde el borde del jardín encuadra los árboles y las torres del templo.", "从花园外缘拍，让树木和教堂钟塔同时入镜。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/plazas-miradores/AMBIENTE%20URBANO%20PLAZOLETA%20BELEN.pdf#page=1",
  ],
  [
    "parque-espana", ["España Park", "Parque España", "西班牙公园"], "Cusco", "city", "square", "Avenida Pardo", "Avenida Pardo",
    ["A small public park on the Paseo de los Héroes", "Parque público junto al Paseo de los Héroes", "英雄大道旁的公共小公园"],
    ["Look across the open space at the corner buildings and tiled roofs. The park makes a compact stop on a walk down Pardo toward the lower end of Avenida El Sol.", "Mira los edificios de esquina y los tejados desde el espacio abierto. El parque es una parada breve al bajar por Pardo hacia el extremo inferior de la avenida El Sol.", "从开阔处可看街角建筑与瓦顶。沿帕尔多大道走向太阳大道下端时，适合在这里短停。"],
    ["From the park side of the junction, frame the broad corner and its roofline.", "Desde el lado del parque, encuadra la esquina abierta y su línea de tejados.", "站在公园一侧，把开阔路口和对面的屋顶线拍进去。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/plazas-miradores/Parque%20Espa%C3%B1a.pdf#page=2",
  ],
  [
    "waka-mesa-redonda", ["Mesa Redonda Sacred Rock", "Waka Mesa Redonda", "梅萨雷东达祭祀石"], "Cusco", "culture", "archaeology", "Avenida Totorapaccha", "Calle Urubambilla",
    ["A sacred rock outcrop in the Totorapaccha neighbourhood", "Afloramiento sagrado en el barrio de Totorapaccha", "托托拉帕恰街区的印加圣石露头"],
    ["The municipal catalogue records the site as Waka Totorapaccha or Pachatosa. Its carved outcrops and intervening paths show how exposed bedrock shaped the site.", "El catálogo municipal registra el lugar como Waka Totorapaccha o Pachatosa. Los afloramientos tallados y los senderos intermedios muestran cómo la roca natural dio forma al sitio.", "市政目录以托托拉帕恰圣地或帕查托萨登记这里。雕凿过的岩石露头和其间的小径，显示古人如何顺着天然岩层布局。"],
    ["From an open path, include more than one outcrop to show the terrain.", "Desde un sendero habilitado, incluye más de un afloramiento para mostrar el terreno.", "在开放小径上尽量纳入两处岩石，拍出地形起伏。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/plazas-miradores/WAKA%20MESA%20REDONDA.pdf#page=1",
  ],
  [
    "teteqaqa", ["Teteqaqa Sacred Rock", "Waka Teteqaqa", "特特卡卡圣石"], "Cusco", "culture", "archaeology", "Avenida Circunvalación", "Avenida Teteqaqa",
    ["A sacred outcrop above the northeastern city streets", "Afloramiento sagrado sobre las calles del noreste del Cusco", "库斯科东北坡地上的特特卡卡圣石"],
    ["Teteqaqa has carved rock surfaces and views over the built-up slope. The catalogue also records a lower platform associated with the cross of Teteqaqa.", "Teteqaqa conserva superficies talladas en la roca y vistas de la ladera urbana. El catálogo también registra una plataforma inferior vinculada a la cruz de Teteqaqa.", "特特卡卡保留雕凿过的岩面，并可俯看沿坡而建的街区。市政档案还记载了与特特卡卡十字架相关的下层平台。"],
    ["Use the public upper approach for a wide view over the rock and neighbourhood.", "Desde el acceso público superior, toma una vista amplia de la roca y el barrio.", "从上方公共入口取广角，把圣石和下方街区一起拍进去。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/plazas-miradores/AMBIENTE%20URBANO%20TETEQAQA.pdf#page=1",
  ],
  [
    "mirador-panticalle", ["Panticalle Viewpoint", "Mirador Panticalle", "潘蒂卡耶观景台"], "Cusco", "city", "viewpoint", "Calle Pantipata", "Mirador Pantipata",
    ["A small roofline viewpoint at the end of Pantipata", "Mirador de tejados al final de Pantipata", "潘蒂帕塔巷尽头的屋顶观景点"],
    ["The catalogue calls the lookout Mirador Pantipata. A narrow paved lane opens to a short view over tiled roofs and the hills beyond.", "El catálogo denomina al punto Mirador Pantipata. Un paso angosto y empedrado se abre a una vista de tejados y cerros.", "市政档案也称这里为潘蒂帕塔观景台。沿窄窄的铺石巷走到尽头，视线从瓦顶延伸到远处山坡。"],
    ["Frame the rooftops from the open end of the lane and leave room behind you.", "Encuadra los tejados desde el extremo abierto del pasaje y deja espacio para pasar.", "从巷口开阔处拍瓦顶，给身后的行人留路。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20MIRADOR%20PANTICALLE.pdf#page=5",
  ],
  [
    "avenida-el-sol", ["El Sol Avenue", "Avenida El Sol", "太阳大道"], "Cusco", "city", "street", "Calle Mantas", "Calle Almagro",
    ["The upper stretch of Cusco’s long avenue toward Qorikancha", "Tramo alto de la avenida que baja hacia Qorikancha", "通往太阳神殿的太阳大道上段"],
    ["The old Huatanay channel helps explain the broad line of the avenue. The blocks below Mantas create a wider street view than the alleys around Plaza de Armas.", "El antiguo cauce del Huatanay ayuda a explicar el trazado de la avenida. Las cuadras que bajan desde Mantas ofrecen una perspectiva más amplia que los callejones de la Plaza de Armas.", "瓦塔奈河的旧河道有助于理解大道的走向。从曼塔斯街往下，路面比武器广场附近的窄巷开阔许多。"],
    ["Shoot down the avenue from a corner pavement and keep the traffic lanes clear.", "Fotografía la perspectiva de la avenida desde una vereda, sin entrar a la calzada.", "站在人行道转角顺着大道拍，避开车道。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/AV%20El%20Sol.pdf#page=2",
  ],
  [
    "paseo-pardo", ["Pardo Promenade", "Avenida Pardo", "帕尔多步行大道"], "Cusco", "city", "street", "Puente del Rosario", "Avenida El Sol",
    ["A planted promenade also known as Paseo de los Héroes", "Paseo arbolado conocido como Paseo de los Héroes", "又称英雄大道的帕尔多林荫步道"],
    ["Pardo is organised around a broad planted strip. Look from the promenade toward the houses along its sides for a contrast with the dense façades nearer the main square.", "Pardo se organiza alrededor de una franja ajardinada. Mira desde el paseo hacia las casas laterales y compáralas con las fachadas más compactas cerca de la plaza mayor.", "帕尔多大道围绕中央绿带展开。从步道看两侧住宅，可以对照武器广场附近更紧凑的沿街立面。"],
    ["Use the central footpath for a view along the planted strip.", "Usa el sendero central para mostrar el eje ajardinado en perspectiva.", "站在中央步道拍绿带的纵深。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/AV%20PARDO.pdf#page=12",
  ],
  [
    "calle-marques", ["Marqués Street", "Calle Marqués", "马尔克斯街"], "Cusco", "city", "street", "Calle San Bernardo", "Plaza San Francisco",
    ["A short shopping street on the approach to Plaza San Francisco", "Calle comercial corta en el acceso a la plaza San Francisco", "通往圣弗朗西斯科广场的短商业街"],
    ["The street runs west from San Bernardo into the open square. Its busy shop entrances occupy the lower part of long, relatively plain façades.", "La calle va hacia el oeste desde San Bernardo hasta la plaza. Los accesos comerciales ocupan la planta baja de fachadas largas y sobrias.", "从圣贝尔纳多街向西，街巷尽头就是开阔的广场。沿街较为简素的长立面底层分布着不少店铺。"],
    ["Stand near the plaza end to show where the street meets the open square.", "Desde el extremo de la plaza, muestra el encuentro entre la calle y el espacio abierto.", "在靠近广场的一端拍，表现窄街过渡到广场的空间变化。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20MARQUES.pdf#page=2",
  ],
  [
    "calle-plateros", ["Plateros Street", "Calle Plateros", "银匠街"], "Cusco", "city", "street", "Plaza de Armas", "Plazoleta Santa Teresa",
    ["A passage from the main square toward Santa Teresa", "Paso de la plaza mayor hacia Santa Teresa", "连接武器广场与圣特雷莎小广场的街道"],
    ["The name recalls the silversmith trade. Above the shops, raised balconies and door surrounds give the block a distinct streetscape on the way to Santa Teresa.", "El nombre recuerda el oficio de los plateros. Sobre los comercios, balcones y marcos de puertas dan carácter al tramo hacia Santa Teresa.", "街名保留了银匠行业的记忆。往圣特雷莎走时，抬头可看商铺上方的挑出式阳台和门框。"],
    ["Photograph the balconies from the opposite pavement where it widens.", "Fotografía los balcones desde un ensanche de la vereda opuesta.", "在对面较宽的人行道上拍成排阳台。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20PLATEROS.pdf#page=2",
  ],
  [
    "calle-procuradores", ["Procuradores Street", "Calle Procuradores", "普罗库拉多雷斯街"], "Cusco", "city", "street", "Plaza de Armas", "Calle Teqsiqocha",
    ["A narrow opening off the main square toward Teqsiqocha", "Paso estrecho de la plaza mayor a Teqsiqocha", "从武器广场通往特克西科恰街的窄巷"],
    ["The municipal survey treats Procuradores as a single short block. Walk its length to see how quickly the broad arcades give way to close-set façades.", "El inventario municipal delimita Procuradores como una sola cuadra corta. Al recorrerla, los portales abiertos ceden pronto a fachadas muy próximas.", "市政档案将普罗库拉多雷斯街登记为短短一个街段。走进去很快就能看到开阔拱廊如何收成两侧贴近的立面。"],
    ["Shoot into the lane from the plaza edge without filling the entrance.", "Fotografía hacia el callejón desde el borde de la plaza, sin tapar el paso.", "从广场边缘向内拍，避开正中入口。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20PROCURADORES.pdf#page=2",
  ],
  [
    "calle-saphy", ["Saphy Street", "Calle Saphy", "萨菲街"], "Cusco", "city", "street", "Calle Plateros", "Plazoleta Santa Teresa",
    ["A street following the old Saphy watercourse", "Calle vinculada al antiguo cauce del Saphy", "沿萨菲旧水道延伸的老街"],
    ["The street follows the line of the Saphy stream through the historic city. Compare its wider roadway with the smaller lanes that lead back toward the plaza.", "La calle sigue el trazado del arroyo Saphy por la ciudad histórica. Compara su calzada ancha con los pasajes estrechos que vuelven hacia la plaza.", "街道沿历史城区的萨菲溪走向延伸。这里的车行路比折回武器广场的巷道更宽，可对照观察。"],
    ["Keep the street in perspective from a broad pavement near Santa Teresa.", "Encuadra la calle en perspectiva desde una vereda amplia cerca de Santa Teresa.", "在圣特雷莎附近较宽的人行道上沿街取景。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20SAPHY.pdf#page=2",
  ],
  [
    "calle-choquechaca", ["Choquechaca Street", "Calle Choquechaca", "乔克查卡街"], "Cusco", "city", "street", "Calle Ruinas", "Pasaje Siete Culebras",
    ["A cross street at the foot of the San Blas climb", "Calle transversal al pie de la subida a San Blas", "横过圣布拉斯坡脚的街道"],
    ["At the crossing with Hatun Rumiyoc, the route up to San Blas begins to climb sharply. Choquechaca gives you a lower alternative for linking the old-town lanes.", "En el cruce con Hatun Rumiyoc empieza la subida marcada hacia San Blas. Choquechaca sirve de enlace por la parte baja entre las calles del centro.", "在与哈通鲁米约克街交会处，去圣布拉斯的路开始陡升。乔克查卡街可作为连接附近老街的低处路线。"],
    ["Frame the crossing from the pavement, with the climbing lane visible beyond it.", "Encuadra el cruce desde la vereda, dejando visible la cuesta al fondo.", "从人行道拍路口，让后方的上坡巷进入画面。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CHOQUECHACA.pdf#page=2",
  ],
  [
    "cuesta-resbalosa", ["Resbalosa Steps", "Cuesta Resbalosa", "雷斯瓦洛萨石阶"], "Cusco", "city", "street", "Calle Waynapata", "Avenida Teófilo Guaylupo",
    ["Steep stone steps toward San Cristóbal", "Escalinata empinada hacia San Cristóbal", "往圣克里斯托瓦尔方向爬升的石阶"],
    ["The narrow climb links Waynapata with the upper streets near Guaylupo. The stone walls and steps make the change in elevation visible within a single block.", "La subida estrecha enlaza Waynapata con las calles altas cerca de Guaylupo. Los muros y escalones hacen visible el desnivel en una sola cuadra.", "狭窄坡道把瓦伊纳帕塔街接到瓜伊卢波大道附近的高处街巷。一个街段内就能看到石墙与台阶表现出的明显落差。"],
    ["Photograph downhill from a safe landing, especially after rain.", "Fotografía cuesta abajo desde un descanso firme, sobre todo tras la lluvia.", "从稳妥的平台向下拍，雨后尤其要避开湿滑石阶。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20%20CUESTA%20RESBALOSA.pdf#page=2",
  ],
  [
    "cuesta-santa-ana", ["Santa Ana Slope", "Cuesta de Santa Ana", "圣安娜坡道"], "Cusco", "city", "street", "Calle Arcopata", "Plazoleta Santa Ana",
    ["A stepped climb from Arcopata to Santa Ana", "Subida escalonada de Arcopata a Santa Ana", "从阿尔科帕塔街通往圣安娜的石阶坡道"],
    ["Buildings on either side follow the incline to Santa Ana. The steps offer a direct link uphill and the square at the top gives a natural place to pause.", "Las fachadas de ambos lados acompañan la pendiente hasta Santa Ana. La escalinata sube directamente y la plaza de arriba permite hacer una pausa.", "两侧建筑顺坡延伸至圣安娜。石阶是上坡的直接路线，坡顶广场适合停下来休息。"],
    ["From the upper steps, capture the descent between the façades.", "Desde los escalones altos, encuadra la bajada entre las fachadas.", "从高处台阶向下拍，让两侧立面夹出坡道纵深。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CUESTA%20DE%20SANTA%20ANA.pdf#page=2",
  ],
  [
    "calle-tandapata", ["Tandapata Street", "Calle Tandapata", "坦达帕塔街"], "Cusco", "city", "street", "Calle Atoqsaycuchi", "Pasaje Pasñapakana",
    ["A hillside lane linking several San Blas stairways", "Calle de ladera que enlaza varias escalinatas de San Blas", "连接圣布拉斯多条石阶的坡地巷道"],
    ["The catalogued stretch crosses Siete Angelitos before reaching Pasñapakana. Watch how the rough stone bases and white upper walls follow the changing grade.", "El tramo catalogado cruza Siete Angelitos antes de llegar a Pasñapakana. Fíjate en cómo los zócalos de piedra y los muros blancos siguen la pendiente.", "市政档案登记的街段穿过七天使街，再接帕斯尼亚帕卡纳巷。留意粗石基座和白墙如何沿坡起伏。"],
    ["Frame the wall bases and paving at a bend, stepping aside for residents.", "Encuadra los zócalos y el pavimento en un recodo sin estorbar el paso.", "在转角拍石墙基座和铺路石，留出居民通行空间。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20TANDAPATA.pdf#page=2",
  ],
  [
    "calle-carmen-alto", ["Carmen Alto Street", "Calle Carmen Alto", "卡门高街"], "Cusco", "city", "street", "Plazoleta San Blas", "Calle Atoqsaycuchi",
    ["The upper continuation of the San Blas square axis", "Continuación alta del eje de la plazoleta San Blas", "圣布拉斯小广场向高处延伸的巷道"],
    ["Carmen Alto is on the uphill side of the square, along the same historic axis as Carmen Bajo. Look up at the deep tiled eaves over the narrow pavement.", "Carmen Alto queda en el lado alto de la plazoleta, sobre el mismo eje histórico que Carmen Bajo. Mira los aleros de teja sobre el paso estrecho.", "卡门高街位于小广场高侧，与卡门低街同在一条历史轴线上。走在窄路上时可抬头看伸出的瓦檐。"],
    ["Use the plaza end for a view of the eaves converging into the lane.", "Desde la plazoleta, encuadra los aleros que convergen hacia el callejón.", "从小广场这端拍两侧瓦檐如何汇入巷道。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CARMEN%20ALTO.pdf#page=2",
  ],
  [
    "calle-carmen-bajo", ["Carmen Bajo Street", "Calle Carmen Bajo", "卡门低街"], "Cusco", "city", "street", "Plazoleta San Blas", "Calle Chiwanpata",
    ["The lower approach from San Blas square to Chiwanpata", "Conexión baja entre la plazoleta San Blas y Chiwanpata", "圣布拉斯小广场通往奇万帕塔街的低侧入口"],
    ["The lane links the square with Chiwanpata in a single short block. Its narrow frontage and doorway rhythm are best seen while moving between those two junctions.", "La calle une la plazoleta con Chiwanpata en una sola cuadra. Sus frentes estrechos y la sucesión de puertas se aprecian al caminar entre ambos cruces.", "从小广场到奇万帕塔街只有短短一个街段。边走边看贴近的立面和沿街依次排列的门口。"],
    ["From the Chiwanpata end, look back along the façades toward the square.", "Desde el extremo de Chiwanpata, mira hacia la plaza a lo largo de las fachadas.", "在奇万帕塔街这一端回望小广场方向的立面。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CARMEN%20BAJO.pdf#page=2",
  ],
  [
    "calle-chiwanpata", ["Chiwanpata Street", "Calle Chiwanpata", "奇万帕塔街"], "Cusco", "city", "street", "Calle Siete Ventanas", "Calle Pumapaqcha",
    ["A hillside connector on the eastern edge of San Blas", "Conexión de ladera en el borde oriental de San Blas", "圣布拉斯东侧的坡地连接街"],
    ["Chiwanpata runs from the Siete Ventanas junction toward the upper neighbourhood. At the turns, sloping paving and tiled houses show the changing grade.", "Chiwanpata comunica el cruce de Siete Ventanas con la parte alta del barrio. En los giros, el pavimento inclinado y las casas de teja dejan ver el desnivel.", "奇万帕塔从七窗街路口通向高处街区。在弯道看铺石和瓦房，可以清楚感到坡度变化。"],
    ["Use a corner with space to include two arms of the sloping junction.", "Elige una esquina despejada para incluir dos brazos del cruce en pendiente.", "在开阔的街角同时拍入坡道交叉口的两个方向。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/Calle%20Chiwanpata.pdf#page=2",
  ],
  [
    "calle-tocuyeros", ["Tocuyeros Street", "Calle Tocuyeros", "托库耶罗斯街"], "Cusco", "city", "street", "Cuesta San Blas", "Cuesta San Blas",
    ["A short side passage off the San Blas ascent", "Pasaje lateral corto de la cuesta de San Blas", "从圣布拉斯坡道岔进去的短巷"],
    ["The Tocuyeros passage branches off Cuesta San Blas and ends at the properties inside the lane. Look at the modest stone paving and the small scale of the end façade.", "El pasaje Tocuyeros sale de la cuesta de San Blas y termina frente a los inmuebles del interior. Fíjate en el pavimento de piedra y la escala reducida de la fachada del fondo.", "托库耶罗斯巷从圣布拉斯坡道分出，在巷内建筑前终止。可看朴素的石铺面和尽头较小尺度的立面。"],
    ["From the public mouth, frame the passage without entering private premises.", "Desde la entrada pública, encuadra el pasaje sin entrar en predios privados.", "从公共巷口取景，避开私人院落。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20TOCUYEROS.pdf#page=2",
  ],
  [
    "calle-atoqsaycuchi", ["Atoqsaycuchi Street", "Calle Atoqsaycuchi", "阿托克赛库奇街"], "Cusco", "city", "street", "Calle Choquechaca", "Calle Carmen Alto",
    ["A short stone stairway up from Choquechaca", "Escalinata corta que sube desde Choquechaca", "从乔克查卡街向上爬升的短石阶"],
    ["The lower surveyed stretch climbs from Choquechaca to Carmen Alto. Close walls keep the steps shaded on parts of the incline.", "El tramo bajo inventariado sube desde Choquechaca hasta Carmen Alto. Los muros próximos dan sombra a parte de la escalinata.", "市政档案中的下段从乔克查卡街爬到卡门高街。两侧墙体靠得近，部分台阶有阴影。"],
    ["Use the lower entrance for a view up the narrow stairs.", "Encuadra la escalera desde el acceso inferior.", "在较低的入口向上拍，表现石阶的窄与陡。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20ATOQSAYCUCHI.pdf#page=2",
  ],
  [
    "calle-siete-ventanas", ["Siete Ventanas Street", "Calle Siete Ventanas", "七窗街"], "Cusco", "city", "street", "Calle Ruinas", "Calle Recoleta",
    ["A sloping link from Calle Ruinas to the Recoleta junction", "Enlace en pendiente entre Ruinas y el cruce de Recoleta", "从鲁伊纳斯街通往雷科莱塔路口的坡道"],
    ["Siete Ventanas passes the Mira Calcetas steps and ends at Recoleta and Chiwanpata. The bend reveals a different line of sight from each end of the street.", "Siete Ventanas pasa por las escaleras de Mira Calcetas y llega al cruce de Recoleta y Chiwanpata. La curva abre una perspectiva distinta desde cada extremo.", "七窗街经过米拉卡尔塞塔斯石阶，连到雷科莱塔和奇万帕塔的路口。弯道两端看到的街景不同。"],
    ["Photograph the curve from a widened pavement rather than the bend itself.", "Fotografía la curva desde un ensanche de la vereda fuera del giro.", "在弯道外侧较宽的人行道上拍街道转弯的线条。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/Calle%207%20Ventanas.pdf#page=2",
  ],
  [
    "calle-awaqpinta", ["Awaqpinta Street", "Calle Awaqpinta", "阿瓦克平塔街"], "Cusco", "city", "street", "Plazoleta Santo Domingo", "Calle Intikahuarina",
    ["A narrow masonry lane beside Qorikancha", "Calle angosta de cantería junto a Qorikancha", "太阳神殿旁的窄石墙巷"],
    ["Awaqpinta starts at Santo Domingo Square. Changes in the size and finish of the masonry along the lane are easiest to see on foot.", "Awaqpinta comienza en la plazoleta Santo Domingo. A pie se aprecian los cambios de tamaño y acabado de la cantería a lo largo de la calle.", "阿瓦克平塔街从圣多明各小广场起步。步行经过时，可以比较一路上石块大小和表面加工的差异。"],
    ["Shoot along the wall with the lower stone courses in the foreground.", "Fotografía en dirección al muro con las hiladas bajas en primer plano.", "沿石墙斜拍，让底部的砌石层占据前景。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20AWAQPINTA.pdf#page=2",
  ],
  [
    "calle-romeritos", ["Romeritos Street", "Calle Romeritos", "罗梅里托斯街"], "Cusco", "city", "street", "Calle Maruri", "Plazoleta Santo Domingo",
    ["A short stone passage from Maruri to Santo Domingo Square", "Paso corto de piedra entre Maruri y Santo Domingo", "从马鲁里街去圣多明各小广场的短石巷"],
    ["Romeritos runs as a single block to Santo Domingo. Its tight corridor offers a close view of the masonry before the street opens out at the plaza.", "Romeritos llega a Santo Domingo en una sola cuadra. El paso angosto permite mirar la cantería de cerca antes de salir a la plazoleta.", "罗梅里托斯街一个街段就走到圣多明各。窄巷里可近看砌石，出巷后视线在小广场打开。"],
    ["Frame the masonry from the wider end of the block.", "Encuadra la cantería desde el extremo más ancho de la cuadra.", "在街段较宽的一端拍石墙，避免停在窄处挡路。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20ROMERITOS.pdf#page=2",
  ],
  [
    "calle-palacio", ["Palacio Street", "Calle Palacio", "宫殿街"], "Cusco", "city", "street", "Calle Triunfo", "Plazoleta Nazarenas",
    ["A museum approach linking Triunfo and Nazarenas", "Acceso a los museos entre Triunfo y Nazarenas", "连接凯旋街和纳萨雷纳斯小广场的博物馆步行线"],
    ["Palacio sets out from the crossroads at Triunfo and Hatun Rumiyoc. The street leads to the open paving of Nazarenas between stone bases and plastered upper walls.", "Palacio sale del encuentro de Triunfo con Hatun Rumiyoc. Lleva a Nazarenas entre zócalos de piedra y muros revocados.", "宫殿街从凯旋街与哈通鲁米约克街交会处起步。穿过下砌石、上抹灰的沿街建筑，便来到纳萨雷纳斯小广场。"],
    ["Use the Nazarenas end to look back at the stone bases and doors.", "Desde Nazarenas, mira hacia los zócalos y las puertas de la calle.", "从纳萨雷纳斯这端回望，拍下石基和门洞。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20PALACIO.pdf#page=6",
  ],
  [
    "calle-pumacurco", ["Pumacurco Street", "Calle Pumacurco", "普马库尔科街"], "Cusco", "city", "street", "Plazoleta Nazarenas", "Calle Waynapata",
    ["The uphill link from Nazarenas to Waynapata", "Subida entre Nazarenas y Waynapata", "从纳萨雷纳斯往瓦伊纳帕塔爬升的街道"],
    ["The street rises from the square between tall walls. Toward Waynapata, paving and narrow façades replace the open character of the museum square.", "La calle sube desde la plazoleta entre muros altos. Hacia Waynapata, las fachadas estrechas sustituyen el espacio abierto de la plaza de los museos.", "从广场出发，街道沿高墙之间向上。越近瓦伊纳帕塔，博物馆广场的开阔视野逐步变成紧凑的沿街立面。"],
    ["Frame the change in level from the lower end at Nazarenas.", "Encuadra el desnivel desde el extremo bajo de Nazarenas.", "从纳萨雷纳斯小广场的低处取景，突出坡度。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/PUMACURCO.pdf#page=2",
  ],
  [
    "calle-waynapata", ["Waynapata Street", "Calle Waynapata", "瓦伊纳帕塔街"], "Cusco", "city", "street", "Calle Pumacurco", "Calle Teqsiqocha",
    ["A stepped connector north of the main square", "Paso escalonado al norte de la plaza mayor", "武器广场北侧的台阶连接街"],
    ["Waynapata connects the Pumacurco side with Teqsiqocha. Use the stepped sections to observe how the old streets follow the hillside behind the main square.", "Waynapata conecta el lado de Pumacurco con Teqsiqocha. En los tramos escalonados se ve cómo las calles siguen la ladera detrás de la plaza mayor.", "瓦伊纳帕塔把普马库尔科街一侧接到特克西科恰街。走在阶梯上，可以看出老街怎样沿武器广场后方的坡地展开。"],
    ["Frame the step rhythm from a landing where people can pass.", "Encuadra la sucesión de escalones desde un descanso con espacio para pasar.", "在有余量的平台上拍台阶的重复线条。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/WAYNAPATA.pdf#page=2",
  ],
  [
    "calle-siete-cuartones", ["Siete Cuartones Street", "Calle Siete Cuartones", "七梁街"], "Cusco", "city", "street", "Parque de la Madre", "Calle Meloq",
    ["A historic street beside the Silvac garden", "Calle histórica junto al jardín de Silvac", "西尔瓦克花园旁的历史街道"],
    ["At Silvac the street opens onto the Parque de la Madre. Farther along, the narrow roadway puts the stone plinths and high walls of the block close to the pavement.", "En Silvac la calle se abre al Parque de la Madre. Más adelante, la calzada estrecha acerca al peatón a los zócalos y muros altos.", "在西尔瓦克处，街道朝母亲公园敞开。继续走，窄车道把两侧石基和高墙拉到身旁。"],
    ["Use the garden-side pavement for an oblique view up the street.", "Desde la vereda del jardín, toma una vista oblicua de la calle.", "从花园侧人行道斜向拍进街里。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20SIETE%20CUARTONES.pdf#page=7",
  ],
  [
    "calle-educandas", ["Educandas Street", "Calle Educandas", "埃杜坎达斯街"], "Cusco", "city", "street", "Calle Granada", "Calle Arones",
    ["A short historic block between Calle Teatro and Arones", "Cuadra histórica entre Teatro y Arones", "剧院街与阿罗内斯街之间的一段老街"],
    ["Educandas is a single short block. White walls and coloured doors stand out on the frontage, and its two junctions make it possible to cross without retracing your steps.", "Educandas ocupa una cuadra corta. Los muros blancos y puertas de color destacan en la fachada y los dos cruces permiten recorrerla sin volver por el mismo sitio.", "埃杜坎达斯街只有短短一个街段。白墙和彩色门扇很醒目，街段两端都有路口，可穿行而过。"],
    ["Shoot the row of doors from the opposite side at a safe crossing.", "Desde el lado opuesto y junto a un cruce seguro, encuadra la sucesión de puertas.", "在安全过街点附近从对侧拍一排门扇。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20EDUCANDAS.pdf#page=2",
  ],
  [
    "calle-hospital", ["Hospital Street", "Calle Hospital", "医院街"], "Cusco", "city", "street", "Calle San Pedro", "Calle Umanchata",
    ["A westward walk beyond the San Pedro market area", "Paseo hacia el oeste desde el entorno del mercado San Pedro", "从圣佩德罗市场一带向西的老街"],
    ["Beyond Calle San Pedro, Calle Hospital follows the street frontage away from the market. Follow the paving past long walls and smaller shops in the residential blocks.", "Después de la calle San Pedro, Hospital se aparta del mercado. Sigue la vereda junto a muros largos y comercios pequeños de las cuadras residenciales.", "医院街从圣佩德罗街一头离开市场一带。沿人行道往西，可看到住宅街段的长墙和小商铺。"],
    ["Choose a clear stretch of pavement to frame the long walls and doorways.", "Busca una vereda despejada para encuadrar los muros largos y sus puertas.", "找一段通畅的人行道，把长墙和门洞一并拍进去。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20HOSPITAL.pdf#page=7",
  ],
  [
    "calle-chaparro", ["Chaparro Street", "Calle Chaparro", "查帕罗街"], "Cusco", "city", "street", "Calle Hospital", "Calle Vitoque",
    ["A market-area link between Hospital and Vitoque", "Conexión del entorno del mercado entre Hospital y Vitoque", "市场街区内连接医院街和维托克街的巷道"],
    ["Chaparro is a narrow connection away from the entrances of the San Pedro market. Its uninterrupted run of street fronts makes the change from the market area to the quieter blocks easy to follow.", "Chaparro es una conexión estrecha fuera de los accesos del mercado San Pedro. La continuidad de las fachadas permite seguir la transición hacia cuadras más tranquilas.", "查帕罗街在圣佩德罗市场入口之外，是一条较窄的连接街。沿连续的立面走，可看到市场街区过渡到相对安静的街段。"],
    ["From the side near Hospital, frame the street in depth and leave the crossing clear.", "Desde el lado de Hospital, toma la perspectiva de la calle sin ocupar el cruce.", "从靠医院街的一端拍纵深，给路口留出通行空间。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20CHAPARRO.pdf#page=2",
  ],
  [
    "calle-ceniza", ["Ceniza Street", "Calle Ceniza", "塞尼萨街"], "Cusco", "city", "street", "Calle Nueva Baja", "Calle Nueva Alta",
    ["A short link between Nueva Baja and Nueva Alta", "Enlace corto entre Nueva Baja y Nueva Alta", "连接新低街与新高街的短巷"],
    ["Ceniza links two parallel streets west of the central plazas. Look for the contrast between the long plain walls and the few openings in its compact façades.", "Ceniza une dos calles paralelas al oeste de las plazas centrales. Observa el contraste entre los muros largos y los pocos vanos de las fachadas compactas.", "塞尼萨街把核心广场以西的两条平行街连起来。紧凑立面上开口较少，可看门窗和长墙间的对比。"],
    ["Take an oblique view from a corner to show the short connecting block.", "Toma una vista oblicua desde una esquina para mostrar la cuadra de enlace.", "从转角斜拍，交代短巷连接两条街的形态。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/INFORME%20CALLE%20%20CENIZA.pdf#page=2",
  ],
  [
    "calle-recoleta", ["Recoleta Street", "Calle Recoleta", "雷科莱塔街"], "Cusco", "city", "street", "Calle Siete Ventanas", "Calle Pumapaqcha",
    ["The street leading east from the Siete Ventanas junction", "Calle que sale hacia el este del cruce de Siete Ventanas", "从七窗街路口向东延伸的街道"],
    ["Recoleta leads from Siete Ventanas and Chiwanpata toward Pumapaqcha. The bend in the lower part opens views of white walls and tiled roofs on both sides.", "Recoleta va desde Siete Ventanas y Chiwanpata hacia Pumapaqcha. La curva de la parte baja abre la vista a muros blancos y tejados a ambos lados.", "雷科莱塔街从七窗街与奇万帕塔交界处延伸至普马帕恰。低处弯道上可看两侧白墙与瓦顶。"],
    ["Use a safe pavement on the lower bend to frame both rooflines.", "Desde una vereda segura en la curva baja, encuadra los tejados de ambos lados.", "从低处弯道旁安全的人行道拍两侧屋顶线。"],
    "https://catalogacion.cusco.gob.pe/assets/pdf/ambientes-urbanos/calles/CALLE%20RECOLETA.pdf#page=2",
  ],
];

const connectionQuestion: Localized = [
  "Can I continue to another street after this stop?",
  "¿Puedo seguir a otra calle después de esta parada?",
  "看完后可以从另一条街继续走吗？",
];

export const cityWalkPlaces: Place[] = rows.map(
  ([slug, name, district, manager, kind, start, end, , history, photoTip, source]) => {
    const approach: Localized = [
      `Start on foot at ${start} and look for the access to ${name[1]}.`,
      `Empieza a pie en ${start} y busca el acceso a ${name[1]}.`,
      `步行到 ${start}，从这里找${name[2]}的入口。`,
    ];
    const onward: Localized = start === end ? [
      "Return to the same street after your visit.",
      "Al terminar, vuelve por la misma calle.",
      "游览结束后从同一条街返回。",
    ] : [
      `After the stop, continue toward ${end} via the public route.`,
      `Después de la parada, sigue hacia ${end} por el paso público.`,
      `看完后沿公共通道继续走向 ${end}。`,
    ];

    return {
      slug, name, manager, history, photoTip, source,
      address: `${start}, ${district}`,
      mapName: name[1],
      area: kind === "archaeology" || kind === "viewpoint" ? "hills" : "centre",
      access: kind === "archaeology" ? "outdoorHeritage" : "public",
      walk: [
        `${approach[0]} ${onward[0]}`,
        `${approach[1]} ${onward[1]}`,
        approach[2] + onward[2],
      ],
      faqQuestion: connectionQuestion,
      faq: onward,
    };
  },
);

export const cityWalkDetails: Partial<Record<string, Detail>> = Object.fromEntries(rows.map(
  ([slug, , , , kind, start, , tagline, , photoTip]) => [
    slug, [kind, tagline, [
      `Begin at ${start} in daylight. ${photoTip[0]}`,
      `Empieza en ${start} con luz de día. ${photoTip[1]}`,
      `建议白天从 ${start} 开始。${photoTip[2]}`,
    ]],
  ],
));

export const cityWalkClusters = [
  ["plaza-santiago", "plaza-belen", "templo-belen", "plazoleta-almudena"],
  ["avenida-el-sol", "calle-awaqpinta", "calle-romeritos", "qorikancha", "paseo-pardo", "parque-espana"],
  ["plaza-de-armas", "calle-plateros", "calle-procuradores", "calle-saphy", "plazoleta-santa-teresa"],
  ["calle-marques", "plaza-san-francisco", "calle-educandas", "calle-siete-cuartones", "plazoleta-silvac"],
  ["hatun-rumiyoc", "calle-palacio", "nazarenas", "calle-pumacurco", "calle-waynapata", "cuesta-resbalosa", "san-cristobal"],
  ["calle-choquechaca", "calle-atoqsaycuchi", "calle-carmen-alto", "calle-tandapata", "siete-angelitos", "san-blas"],
  ["san-blas", "calle-carmen-bajo", "calle-chiwanpata", "calle-tocuyeros", "calle-siete-ventanas", "calle-recoleta"],
  ["mercado-san-pedro", "calle-hospital", "calle-chaparro", "calle-ceniza", "cuesta-santa-ana", "plazoleta-santa-ana"],
  ["waka-mesa-redonda", "teteqaqa", "mirador-panticalle", "calle-recoleta"],
];
