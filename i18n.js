/* Locale packs: English, Arabic, Italian, Russian, Spanish, German.
   French and the original English UI are defined in app.js. */
const locales = {fr:'Français',en:'English',ar:'العربية',it:'Italiano',ru:'Русский',es:'Español',de:'Deutsch'};
const localeNames={fr:'FR',en:'EN',ar:'AR',it:'IT',ru:'RU',es:'ES',de:'DE'};
const moreLabels = `
craft|المهن والتصنيع|Professioni e crafting|Профессии и крафт|Profesiones y fabricación|Berufe & Herstellung
trade|المقايضات|Scambi|Торговля|Intercambios|Handel
planner|قريتي|Il mio villaggio|Моя деревня|Mi aldea|Mein Dorf
navigation|استكشف|ESPLORA|ОБЗОР|EXPLORAR|ENTDECKEN
guide|دليل القرويين|GUIDA AI VILLICI|ГИД ПО ЖИТЕЛЯМ|GUÍA DE ALDEANOS|DORFBEWOHNER-GUIDE
vref|مرجع 1.21|Riferimento 1.21|Версия 1.21|Referencia 1.21|Referenz 1.21
actual|الموقع الحالي|Sito attuale|Текущий сайт|Sitio actual|Aktuelle Website
community|دليل مجتمعي غير رسمي.|Guida non ufficiale della community.|Неофициальный справочник сообщества.|Guía comunitaria no oficial.|Inoffizieller Community-Guide.
title|قريتك،<br><em>بطريقتك.</em>|Il villaggio,<br><em>a modo tuo.</em>|Твоя деревня,<br><em>по-твоему.</em>|Tu aldea,<br><em>a tu manera.</em>|Dein Dorf,<br><em>dein Weg.</em>
hero|استكشف مهن القرويين، واصنع كتل عملهم وجهّز كل الموارد المطلوبة.|Esplora le professioni dei villici, crea i loro blocchi da lavoro e prepara tutte le risorse.|Изучай профессии жителей, создавай рабочие блоки и собирай ресурсы.|Explora las profesiones de los aldeanos, fabrica sus bloques de trabajo y prepara tus recursos.|Entdecke die Berufe der Dorfbewohner, stelle ihre Arbeitsblöcke her und sammle Ressourcen.
explore|استكشف المهن|Esplora le professioni|Выбрать профессию|Explorar profesiones|Berufe entdecken
trades|عرض المقايضات|Vedi gli scambi|Посмотреть сделки|Ver intercambios|Handel ansehen
jobs|مهن|professioni|профессий|profesiones|Berufe
exchanges|مقايضات|scambi|сделок|intercambios|Handelsangebote
enchants|تعاويذ|incantesimi|чар|encantamientos|Verzauberungen
jobsTitle|مهن القرية|Le professioni del villaggio|Профессии деревни|Profesiones de la aldea|Berufe im Dorf
jobsSubtitle|اختر مهنة لاكتشاف كتلة العمل الخاصة بها.|Scegli una professione per scoprire il suo blocco da lavoro.|Выбери профессию и узнай её рабочий блок.|Elige una profesión para descubrir su bloque de trabajo.|Wähle einen Beruf, um den zugehörigen Arbeitsblock zu entdecken.
favorites|المفضلة|Preferiti|Избранное|Favoritos|Favoriten
searchJobs|ابحث عن مهنة أو كتلة أو مكوّن…|Cerca professione, blocco o ingrediente…|Поиск профессии, блока или компонента…|Buscar profesión, bloque o ingrediente…|Beruf, Block oder Zutat suchen…
noResults|لا توجد نتائج. جرّب بحثًا آخر.|Nessun risultato. Prova un'altra ricerca.|Нет результатов. Попробуй другой запрос.|Sin resultados. Prueba otra búsqueda.|Keine Treffer. Versuche eine andere Suche.
noFavorites|لا توجد مفضلات. أضف نجمة إلى مهنة لتجدها هنا.|Nessun preferito. Aggiungi una stella a una professione.|Нет избранного. Отметь профессию звездой.|Sin favoritos. Marca una profesión con una estrella.|Keine Favoriten. Markiere einen Beruf mit einem Stern.
recipe|وصفة التصنيع|Ricetta di crafting|Рецепт крафта|Receta de fabricación|Herstellungsrezept
craftGuide|التصنيع|CRAFTING|КРАФТ|FABRICACIÓN|HERSTELLUNG
base|مورد أساسي|Risorsa di base|Базовый ресурс|Recurso básico|Grundressource
smelt|الصهر|Fusione|Переплавка|Fundición|Schmelzen
ingredients|المكوّنات|Ingredienti|Компоненты|Ingredientes|Zutaten
viewRecipe|عرض الوصفة|Vedi la ricetta|Посмотреть рецепт|Ver receta|Rezept ansehen
obtain|طريقة الحصول عليه|Come ottenerlo|Как получить|Cómo conseguirlo|So erhältst du es
addPlan|أضف إلى القرية|Aggiungi al villaggio|Добавить в деревню|Añadir a mi aldea|Zum Dorf hinzufügen
copy|نسخ القائمة|Copia lista|Копировать список|Copiar lista|Liste kopieren
clearChecks|إلغاء جميع العلامات|Deseleziona tutto|Снять все отметки|Desmarcar todo|Alles abwählen
resources|قائمة الموارد|Lista delle risorse|Список ресурсов|Lista de recursos|Ressourcenliste
qty|الكمية المراد تصنيعها|Quantità da creare|Количество для крафта|Cantidad a fabricar|Herzustellen
collected|تم جمعها|raccolte|собрано|recogidos|gesammelt
types|أنواع الموارد|tipi di risorse|типов ресурсов|tipos de recursos|Ressourcentypen
fuelNote|الحساب من الصفر مع إعادة استخدام الفائض. لا يشمل الوقود وأدوات الجمع.|Calcolo da zero, riutilizzando gli avanzi. Carburante e strumenti esclusi.|Расчёт с нуля с учётом остатков. Топливо и инструменты не включены.|Cálculo desde cero, reutilizando sobrantes. No incluye combustible ni herramientas.|Berechnung ab null mit Wiederverwendung von Überschüssen. Brennstoff und Werkzeuge nicht enthalten.
smelts|عمليات صهر · يلزم فرن ووقود.|operazioni di fusione · servono fornace e carburante.|операций переплавки · нужны печь и топливо.|operaciones de fundición · requiere horno y combustible.|Schmelzvorgänge · Ofen und Brennstoff erforderlich.
copied|تم نسخ القائمة!|Lista copiata!|Список скопирован!|¡Lista copiada!|Liste kopiert!
copyFail|انسخ القائمة يدويًا:|Copia manualmente la lista:|Скопируй список вручную:|Copia la lista manualmente:|Liste manuell kopieren:
added|تمت الإضافة إلى المخطط!|Aggiunto al pianificatore!|Добавлено в план!|¡Añadido al planificador!|Zum Planer hinzugefügt!
addFav|أضف إلى المفضلة|Aggiungi ai preferiti|В избранное|Añadir a favoritos|Zu Favoriten hinzufügen
removeFav|إزالة من المفضلة|Rimuovi dai preferiti|Удалить из избранного|Quitar de favoritos|Aus Favoriten entfernen
remove|إزالة|Rimuovi|Удалить|Quitar|Entfernen
tip|نصيحة للبقاء|Consiglio di sopravvivenza|Совет по выживанию|Consejo de supervivencia|Überlebenstipp
tipText|ضع الكتلة بالقرب من قروي بالغ عاطل عن العمل يستطيع الوصول إليها. أول مقايضة تثبّت مهنته. القرويون ذوو الثياب الخضراء لا يمكنهم العمل.|Posiziona il blocco vicino a un villico adulto disoccupato che possa raggiungerlo. Uno scambio blocca la professione. I villici con abiti verdi non possono lavorare.|Поставь блок рядом со взрослым безработным жителем, чтобы он мог до него добраться. Сделка закрепляет профессию. Жители в зелёной одежде не могут работать.|Coloca el bloque cerca de un aldeano adulto desempleado que pueda alcanzarlo. Un intercambio fija su profesión. Los aldeanos de ropa verde no pueden trabajar.|Platziere den Block bei einem arbeitslosen erwachsenen Dorfbewohner, der ihn erreichen kann. Ein Handel fixiert den Beruf. Grün gekleidete Nichtsnutze können nicht arbeiten.
tradeEyebrow|سوق القرية|IL MERCATO DEL VILLAGGIO|РЫНОК ДЕРЕВНИ|EL MERCADO DE LA ALDEA|DER DORFMARKT
tradeHeading|المقايضات|Gli scambi|Торговля|Intercambios|Handel
tradeDesc|كتالوج Java 1.21 من الإصدار الأول دون إعادة التوازن التجريبي. تختلف العروض حسب القروي والإصدار وأحيانًا المنطقة الحيوية.|Catalogo Java 1.21 dalla V1, senza riequilibrio sperimentale. Le offerte variano per villico, versione e talvolta bioma.|Каталог Java 1.21 из V1 без экспериментальной перебалансировки. Предложения зависят от жителя, версии и иногда биома.|Catálogo Java 1.21 de la V1, sin reequilibrio experimental. Las ofertas varían según aldeano, versión y a veces bioma.|Java-1.21-Katalog aus V1 ohne experimentelle Neugewichtung. Angebote variieren nach Dorfbewohner, Version und teilweise Biom.
allJobs|كل المهن|Tutte le professioni|Все профессии|Todas las profesiones|Alle Berufe
allRanks|كل المستويات|Tutti i livelli|Все уровни|Todos los niveles|Alle Stufen
allTrades|كل المقايضات|Tutti gli scambi|Все сделки|Todos los intercambios|Alle Handelsangebote
earn|كسب الزمرد|Guadagna smeraldi|Получить изумруды|Ganar esmeraldas|Smaragde verdienen
spend|شراء العناصر|Compra oggetti|Купить предметы|Comprar objetos|Gegenstände kaufen
tradeSearch|عنصر أو مهنة…|Oggetto o professione…|Предмет или профессия…|Objeto o profesión…|Gegenstand oder Beruf…
tradeFoot|أسعار أساسية ونطاقات إرشادية من الإصدار الأول، دون الطلب والسمعة والخصومات. عروض مجمّعة وكتالوج غير شامل.|Prezzi base e intervalli indicativi dalla V1, senza domanda, reputazione o sconti. Offerte raggruppate; catalogo non esaustivo.|Базовые и ориентировочные цены из V1 без учёта спроса, репутации и скидок. Предложения сгруппированы; каталог неполный.|Precios base y rangos orientativos de la V1, sin demanda, reputación ni descuentos. Ofertas agrupadas y catálogo no exhaustivo.|Richtwerte aus V1 ohne Nachfrage, Ruf oder Rabatte. Gruppierte Angebote; Katalog nicht vollständig.
offer|عروض معروضة|offerte mostrate|предложений|ofertas mostradas|Angebote
profession|المهنة|Professione|Профессия|Profesión|Beruf
rank|المستوى|Livello|Уровень|Nivel|Stufe
give|تعطي|Dai|Отдаёшь|Entregas|Du gibst
receive|تحصل على|Ricevi|Получаешь|Recibes|Du erhältst
recipeLink|عرض الوصفة|Vedi la ricetta|Посмотреть рецепт|Ver receta|Rezept ansehen
enchTitle|كتب مسحورة|Libri incantati|Зачарованные книги|Libros encantados|Verzauberte Bücher
enchDesc|الأسعار بالزمرد بالإضافة إلى كتاب عادي. ✦ تعويذة كنز. لا تُباع تعاويذ سرعة الروح والتسلل السريع واندفاع الرياح.|Prezzi in smeraldi più un libro normale. ✦ Incantesimo tesoro. Velocità delle anime, Passo furtivo e Raffica di vento non sono venduti.|Цены в изумрудах плюс обычная книга. ✦ Сокровищные чары. Скорость души, Проворство и Порыв ветра не продаются.|Precios en esmeraldas más un libro normal. ✦ Encantamiento de tesoro. Velocidad de almas, Sigilo veloz y Ráfaga de viento no se venden.|Preise in Smaragden plus ein normales Buch. ✦ Schatzverzauberung. Seelenläufer, Flinkes Schleichen und Windstoß werden nicht verkauft.
enchSearch|ابحث عن تعويذة…|Cerca un incantesimo…|Поиск чар…|Buscar encantamiento…|Verzauberung suchen…
enchName|التعويذة|Incantesimo|Чары|Encantamiento|Verzauberung
levels|المستويات|Livelli|Уровни|Niveles|Stufen
price|السعر الأدنى والأقصى حسب المستوى|Prezzo minimo–massimo per livello|Мин.–макс. цена по уровню|Precio mín.–máx. por nivel|Min.–Max.-Preis pro Stufe
planEyebrow|مشروعك|IL TUO PROGETTO|ТВОЙ ПРОЕКТ|TU PROYECTO|DEIN PROJEKT
planHeading|قريتي|Il mio villaggio|Моя деревня|Mi aldea|Mein Dorf
planDesc|خطط لتصنيع عدة كتل عمل واجمع كل الموارد في قائمة واحدة.|Pianifica più blocchi da lavoro e raccogli le risorse in un'unica lista.|Запланируй несколько рабочих блоков и собери все ресурсы в одном списке.|Planifica varios bloques de trabajo y reúne los recursos en una sola lista.|Plane mehrere Arbeitsblöcke und sammle alle Ressourcen in einer Liste.
planTitle|كتل العمل الخاصة بي|I miei blocchi da lavoro|Мои рабочие блоки|Mis bloques de trabajo|Meine Arbeitsblöcke
planEmpty|قريتك فارغة. أضف الكتل التي تريد تصنيعها.|Il villaggio è vuoto. Aggiungi i blocchi da creare.|Деревня пуста. Добавь блоки, которые хочешь создать.|Tu aldea está vacía. Añade los bloques que quieras fabricar.|Dein Dorf ist leer. Füge die Blöcke hinzu, die du herstellen möchtest.
add|إضافة|Aggiungi|Добавить|Añadir|Hinzufügen
clearPlan|إفراغ المشروع|Svuota il progetto|Очистить проект|Vaciar proyecto|Projekt leeren
clearConfirm|هل تريد إفراغ المشروع وقائمة موارده؟|Svuotare il progetto e la lista delle risorse?|Очистить проект и список ресурсов?|¿Vaciar el proyecto y su lista de recursos?|Projekt und Ressourcenliste leeren?
total|إجمالي كتل العمل|Totale dei blocchi|Всего рабочих блоков|Total de bloques de trabajo|Arbeitsblöcke gesamt
saved|محفوظ على هذا الجهاز|Salvato su questo dispositivo|Сохранено на этом устройстве|Guardado en este dispositivo|Auf diesem Gerät gespeichert
none|أضف كتلة لحساب الموارد.|Aggiungi un blocco per calcolare le risorse.|Добавь блок для расчёта ресурсов.|Añade un bloque para calcular los recursos.|Füge einen Block zur Ressourcenberechnung hinzu.
footer|دليل غير رسمي · غير تابع لـ Mojang أو Microsoft.|Guida non ufficiale · Non affiliata a Mojang o Microsoft.|Неофициальный гид · Не связан с Mojang или Microsoft.|Guía no oficial · Sin afiliación con Mojang o Microsoft.|Inoffizieller Guide · Nicht mit Mojang oder Microsoft verbunden.
theme|تغيير المظهر|Cambia tema|Сменить тему|Cambiar tema|Design wechseln
dark|الوضع الداكن|Tema scuro|Тёмная тема|Tema oscuro|Dunkles Design
light|الوضع الفاتح|Tema chiaro|Светлая тема|Tema claro|Helles Design
language|اللغة|Lingua|Язык|Idioma|Sprache
`.trim().split('\n').map(l=>l.split('|'));
const extraLocales=['ar','it','ru','es','de'];
const glossaryText = `
Novice|Novice|مبتدئ|Novizio|Новичок|Novato|Neuling
Apprenti|Apprentice|متدرّب|Apprendista|Подмастерье|Aprendiz|Lehrling
Compagnon|Journeyman|متمرس|Qualificato|Ремесленник|Oficial|Geselle
Expert|Expert|خبير|Esperto|Эксперт|Experto|Experte
Maître|Master|محترف|Maestro|Мастер|Maestro|Meister
Pupitre|Lectern|منبر القراءة|Leggio|Кафедра|Atril|Lesepult
Composteur|Composter|صندوق السماد|Compostiera|Компостница|Compostador|Komposter
Haut fourneau|Blast furnace|فرن الصهر|Altoforno|Плавильная печь|Alto horno|Schmelzofen
Meule|Grindstone|حجر الجلخ|Mola|Точило|Afiladora|Schleifstein
Table de forge|Smithing table|طاولة الحدادة|Banco da forgiatura|Стол кузнеца|Mesa de herrería|Schmiedetisch
Fumoir|Smoker|مدخنة|Affumicatore|Коптильня|Ahumador|Räucherofen
Tonneau|Barrel|برميل|Barile|Бочка|Barril|Fass
Table de cartographie|Cartography table|طاولة رسم الخرائط|Banco da cartografia|Стол картографа|Mesa de cartografía|Kartentisch
Alambic|Brewing stand|حامل التخمير|Alambicco|Зельеварка|Soporte para pociones|Braustand
Chaudron|Cauldron|مرجل|Calderone|Котёл|Caldero|Kessel
Table d’archerie|Fletching table|طاولة صنع السهام|Banco da impennatura|Стол лучника|Mesa de flechas|Bognertisch
Tailleur de pierre|Stonecutter|قاطع الحجارة|Tagliapietre|Камнерез|Cortapiedras|Steinsäge
Métier à tisser|Loom|نول|Telaio|Ткацкий станок|Telar|Webstuhl
Bibliothécaire|Librarian|أمين المكتبة|Bibliotecario|Библиотекарь|Bibliotecario|Bibliothekar
Fermier|Farmer|مزارع|Contadino|Фермер|Granjero|Bauer
Forgeron d’armures|Armorer|صانع الدروع|Armaiolo|Бронник|Armero|Rüstungsschmied
Forgeron d’armes|Weaponsmith|صانع الأسلحة|Fabbro di armi|Оружейник|Herrero de armas|Waffenschmied
Forgeron d’outils|Toolsmith|صانع الأدوات|Fabbro di utensili|Инструментальщик|Herrero de herramientas|Werkzeugschmied
Boucher|Butcher|جزّار|Macellaio|Мясник|Carnicero|Fleischer
Pêcheur|Fisherman|صياد سمك|Pescatore|Рыбак|Pescador|Fischer
Cartographe|Cartographer|رسّام الخرائط|Cartografo|Картограф|Cartógrafo|Kartograf
Prêtre|Cleric|كاهن|Chierico|Священник|Clérigo|Geistlicher
Tanneur|Leatherworker|دبّاغ|Cuoiaio|Кожевник|Curtidor|Gerber
Fléchier|Fletcher|صانع السهام|Arciere|Лучник|Flechero|Pfeilmacher
Maçon|Mason|بنّاء|Muratore|Каменщик|Albañil|Steinmetz
Berger|Shepherd|راعٍ|Pastore|Пастух|Pastor|Schäfer
Bibliothèque|Bookshelf|رف كتب|Libreria|Книжная полка|Librería|Bücherregal
Dalle en bois|Wooden slab|بلاطة خشبية|Lastra di legno|Деревянная плита|Losa de madera|Holzstufe
Planches|Planks|ألواح خشبية|Assi|Доски|Tablones|Bretter
Livre|Book|كتاب|Libro|Книга|Libro|Buch
Papier|Paper|ورق|Carta|Бумага|Papel|Papier
Bâton|Stick|عصا|Bastone|Палка|Palo|Stock
Fourneau|Furnace|فرن|Fornace|Печь|Horno|Ofen
Dalle de roche|Stone slab|بلاطة حجرية|Lastra di pietra|Каменная плита|Losa de piedra|Steinstufe
Roche|Stone|حجر|Pietra|Камень|Piedra|Stein
Roche lisse|Smooth stone|حجر أملس|Pietra liscia|Гладкий камень|Piedra lisa|Glatter Stein
Lingot de fer|Iron ingot|سبيكة حديد|Lingotto di ferro|Железный слиток|Lingote de hierro|Eisenbarren
Bûche|Log|جذع خشبي|Tronco|Бревно|Tronco|Stamm
Canne à sucre|Sugar cane|قصب السكر|Canna da zucchero|Сахарный тростник|Caña de azúcar|Zuckerrohr
Cuir|Leather|جلد|Cuoio|Кожа|Cuero|Leder
Peau de lapin|Rabbit hide|جلد أرنب|Pelle di coniglio|Кроличья шкурка|Piel de conejo|Kaninchenfell
Cuir (alternative)|Leather (alternative)|جلد (بديل)|Cuoio (alternativa)|Кожа (вариант)|Cuero (alternativa)|Leder (Alternative)
Fer brut|Raw iron|حديد خام|Ferro grezzo|Рудное железо|Hierro en bruto|Roheisen
Pierres|Cobblestone|حصى حجرية|Pietrisco|Булыжник|Roca|Bruchstein
Bâton de Blaze|Blaze rod|عصا اللهب|Verga di blaze|Огненный стержень|Vara de blaze|Lohenrute
Silex|Flint|صوّان|Selce|Кремень|Pedernal|Feuerstein
Ficelle|String|خيط|Cordicella|Нить|Hilo|Faden
Utilise trois planches du même type.|Use three planks of the same type.|استخدم ثلاثة ألواح من النوع نفسه.|Usa tre assi dello stesso tipo.|Используй три доски одного типа.|Usa tres tablones del mismo tipo.|Verwende drei Bretter derselben Holzart.
Recette sans forme imposée.|Shapeless recipe.|وصفة بلا شكل محدد.|Ricetta senza forma fissa.|Бесформенный рецепт.|Receta sin forma fija.|Formloses Rezept.
Cuire des pierres dans un fourneau.|Smelt cobblestone in a furnace.|اصهر الحصى الحجرية في فرن.|Cuoci il pietrisco in una fornace.|Переплавь булыжник в печи.|Funde roca en un horno.|Schmelze Bruchstein im Ofen.
Cuire de la roche dans un fourneau.|Smelt stone in a furnace.|اصهر الحجر في فرن.|Cuoci la pietra in una fornace.|Переплавь камень в печи.|Funde piedra en un horno.|Schmelze Stein im Ofen.
Cuire le fer brut dans un fourneau.|Smelt raw iron in a furnace.|اصهر الحديد الخام في فرن.|Cuoci il ferro grezzo in una fornace.|Переплавь рудное железо в печи.|Funde hierro en bruto en un horno.|Schmelze Roheisen im Ofen.
Coupe un arbre. Le chêne est utilisé comme exemple.|Chop a tree. Oak is used as an example.|اقطع شجرة. البلوط مثال.|Abbatti un albero. La quercia è un esempio.|Сруби дерево. Дуб приведён как пример.|Tala un árbol. Se usa el roble como ejemplo.|Fälle einen Baum. Eiche dient als Beispiel.
Récolte les cannes près de l’eau.|Harvest sugar cane near water.|احصد القصب قرب الماء.|Raccogli la canna vicino all'acqua.|Собери тростник возле воды.|Recoge caña cerca del agua.|Ernte Zuckerrohr am Wasser.
Obtiens du cuir sur les vaches, ou fabrique-le avec 4 peaux de lapin.|Get leather from cows or craft it from 4 rabbit hides.|احصل على الجلد من الأبقار أو اصنعه من 4 جلود أرانب.|Ottieni cuoio dalle mucche o crealo con 4 pelli di coniglio.|Получи кожу с коров или из 4 кроличьих шкурок.|Consigue cuero de vacas o fabrícalo con 4 pieles de conejo.|Erhalte Leder von Kühen oder stelle es aus 4 Kaninchenfellen her.
Obtiens-la sur les lapins.|Obtain it from rabbits.|احصل عليه من الأرانب.|Ottienila dai conigli.|Получи с кроликов.|Consíguela de conejos.|Erhalte es von Kaninchen.
Mine du minerai de fer avec une pioche en pierre ou meilleure.|Mine iron ore with a stone pickaxe or better.|استخرج خام الحديد بمعول حجري أو أفضل.|Scava il minerale di ferro con un piccone di pietra o migliore.|Добудь железную руду каменной киркой или лучше.|Extrae mena de hierro con un pico de piedra o mejor.|Baue Eisenerz mit einer Steinspitzhacke oder besser ab.
Mine de la roche avec une pioche.|Mine stone with a pickaxe.|استخرج الحجر بمعول.|Scava la pietra con un piccone.|Добудь камень киркой.|Extrae piedra con un pico.|Baue Stein mit einer Spitzhacke ab.
Obtiens-le sur les Blazes dans une forteresse du Nether.|Obtain it from blazes in a Nether fortress.|احصل عليها من كائنات اللهب في حصن النذر.|Ottienila dai blaze in una fortezza del Nether.|Получи с ифритов в крепости Незера.|Consíguela de blazes en una fortaleza del Nether.|Erhalte sie von Lohen in einer Netherfestung.
Casse du gravier pour avoir une chance d’obtenir du silex.|Break gravel for a chance to obtain flint.|اكسر الحصى للحصول على فرصة لإيجاد الصوان.|Rompi la ghiaia per avere la possibilità di ottenere selce.|Разбей гравий, чтобы получить шанс найти кремень.|Rompe grava para tener la posibilidad de conseguir pedernal.|Baue Kies ab, um möglicherweise Feuerstein zu erhalten.
Obtiens-la sur les araignées ou en cassant des toiles avec une épée.|Obtain it from spiders or break cobwebs with a sword.|احصل عليه من العناكب أو بقطع الشباك بالسيف.|Ottienila dai ragni o tagliando le ragnatele con una spada.|Получи с пауков или разруши паутину мечом.|Consíguelo de arañas o rompiendo telarañas con una espada.|Erhalte Fäden von Spinnen oder zerstöre Spinnweben mit einem Schwert.
Alternative : peaux de lapin|Alternative: rabbit hides|بديل: جلود الأرانب|Alternativa: pelli di coniglio|Вариант: кроличьи шкурки|Alternativa: pieles de conejo|Alternative: Kaninchenfelle
Émeraude|Emerald|زمردة|Smeraldo|Изумруд|Esmeralda|Smaragd
Émeraudes|Emeralds|زمرد|Smeraldi|Изумруды|Esmeraldas|Smaragde
`;
const tradeGlossary = `
Arbalète|Crossbow|قوس مستعرض|Balestra|Арбалет|Ballesta|Armbrust
Arbalète enchantée|Enchanted crossbow|قوس مستعرض مسحور|Balestra incantata|Зачарованный арбалет|Ballesta encantada|Verzauberte Armbrust
Arc|Bow|قوس|Arco|Лук|Arco|Bogen
Arc enchanté|Enchanted bow|قوس مسحور|Arco incantato|Зачарованный лук|Arco encantado|Verzauberter Bogen
Argiles|Clay balls|كرات طين|Palle d'argilla|Комки глины|Bolas de arcilla|Tonklumpen
Armure de cheval en cuir|Leather horse armor|درع حصان جلدي|Bardatura di cuoio|Кожаная конская броня|Armadura de caballo de cuero|Lederpferderüstung
Baies sucrées|Sweet berries|توت حلو|Bacche dolci|Сладкие ягоды|Bayas dulces|Süßbeeren
Bannière|Banner|راية|Stendardo|Флаг|Estandarte|Banner
Bateau (selon biome)|Boat (biome dependent)|قارب (حسب المنطقة الحيوية)|Barca (secondo il bioma)|Лодка (по биому)|Barca (según bioma)|Boot (je nach Biom)
Betteraves|Beetroots|شمندر|Barbabietole|Свёкла|Remolachas|Rote Bete
Bloc ou pilier de quartz|Quartz block or pillar|كتلة أو عمود كوارتز|Blocco o pilastro di quarzo|Кварцевый блок или колонна|Bloque o pilar de cuarzo|Quarzblock oder Quarzsäule
Blocs d’algues séchées|Dried kelp blocks|كتل عشب البحر المجفف|Blocchi di alghe essiccate|Блоки сушёной ламинарии|Bloques de algas secas|Getrocknete Seetangblöcke
Blés|Wheat|قمح|Grano|Пшеница|Trigo|Weizen
Bottes en cuir|Leather boots|حذاء جلدي|Stivali di cuoio|Кожаные ботинки|Botas de cuero|Lederstiefel
Bottes en diamant enchantées|Enchanted diamond boots|حذاء ألماس مسحور|Stivali di diamante incantati|Зачарованные алмазные ботинки|Botas de diamante encantadas|Verzauberte Diamantstiefel
Bottes en fer|Iron boots|حذاء حديدي|Stivali di ferro|Железные ботинки|Botas de hierro|Eisenstiefel
Bottes en mailles|Chainmail boots|حذاء زرد|Stivali di maglia|Кольчужные ботинки|Botas de cota de malla|Kettenstiefel
Bouclier|Shield|درع|Scudo|Щит|Escudo|Schild
Boussole|Compass|بوصلة|Bussola|Компас|Brújula|Kompass
Briques|Bricks|طوب|Mattoni|Кирпичи|Ladrillos|Ziegel
Bâtons|Sticks|عصي|Bastoni|Палки|Palos|Stöcke
Bœufs crus|Raw beef|لحم بقر نيء|Manzo crudo|Сырая говядина|Ternera cruda|Rohes Rindfleisch
Cadre|Item frame|إطار عرض|Cornice|Рамка|Marco|Rahmen
Canne à pêche enchantée|Enchanted fishing rod|سنارة صيد مسحورة|Canna da pesca incantata|Зачарованная удочка|Caña de pescar encantada|Verzauberte Angel
Carapaces de tortue (scutelles)|Turtle scutes|حراشف سلحفاة|Scuti di tartaruga|Черепашьи щитки|Escamas de tortuga|Schildkrötenschilde
Carottes|Carrots|جزر|Carote|Морковь|Zanahorias|Karotten
Carottes dorées|Golden carrots|جزر ذهبي|Carote d'oro|Золотая морковь|Zanahorias doradas|Goldene Karotten
Carte d’exploration des bois|Woodland explorer map|خريطة استكشاف الغابة|Mappa di esplorazione forestale|Карта лесного исследователя|Mapa de exploración del bosque|Waldentdeckerkarte
Carte d’exploration océanique|Ocean explorer map|خريطة استكشاف المحيط|Mappa di esplorazione oceanica|Карта океанского исследователя|Mapa de exploración oceánica|Ozeanentdeckerkarte
Carte vierge|Empty map|خريطة فارغة|Mappa vuota|Пустая карта|Mapa vacío|Leere Karte
Casque en cuir|Leather cap|خوذة جلدية|Cappello di cuoio|Кожаный шлем|Gorro de cuero|Lederkappe
Casque en diamant enchanté|Enchanted diamond helmet|خوذة ألماس مسحورة|Elmo di diamante incantato|Зачарованный алмазный шлем|Casco de diamante encantado|Verzauberter Diamanthelm
Casque en fer|Iron helmet|خوذة حديدية|Elmo di ferro|Железный шлем|Casco de hierro|Eisenhelm
Casque en mailles|Chainmail helmet|خوذة زرد|Elmo di maglia|Кольчужный шлем|Casco de cota de malla|Kettenhaube
Chairs putréfiées|Rotten flesh|لحم متعفن|Carne marcia|Гнилая плоть|Carne podrida|Verrottetes Fleisch
Charbons|Coal|فحم|Carbone|Уголь|Carbón|Kohle
Cisailles|Shears|مقص|Cesoie|Ножницы|Tijeras|Schere
Citrouilles|Pumpkins|يقطين|Zucche|Тыквы|Calabazas|Kürbisse
Cloche|Bell|جرس|Campana|Колокол|Campana|Glocke
Cookies|Cookies|بسكويت|Biscotti|Печенье|Galletas|Kekse
Crochets|Tripwire hooks|خطافات الأسلاك|Ganci per filo|Крюки|Ganchos de cuerda|Haken
Cuirs|Leather|جلد|Cuoio|Кожа|Cuero|Leder
Diamant|Diamond|ألماس|Diamante|Алмаз|Diamante|Diamant
Feu de camp|Campfire|نار مخيم|Falò|Костёр|Hoguera|Lagerfeuer
Ficelles|String|خيوط|Cordicelle|Нити|Hilos|Fäden
Fiole d’expérience|Bottle o' enchanting|زجاجة خبرة|Ampolla di esperienza|Пузырёк опыта|Frasco con experiencia|Erfahrungsfläschchen
Fioles|Glass bottles|قوارير زجاجية|Ampolle di vetro|Пузырьки|Frascos de cristal|Glasflaschen
Flèches|Arrows|سهام|Frecce|Стрелы|Flechas|Pfeile
Flèches à effet|Tipped arrows|سهام ذات تأثير|Frecce con effetto|Стрелы с эффектом|Flechas con efecto|Getränkte Pfeile
Granites, diorites ou andésites|Granite, diorite or andesite|جرانيت أو ديوريت أو أنديسيت|Granito, diorite o andesite|Гранит, диорит или андезит|Granito, diorita o andesita|Granit, Diorit oder Andesit
Graviers|Gravel|حصى|Ghiaia|Гравий|Grava|Kies
Gâteau|Cake|كعكة|Torta|Торт|Tarta|Kuchen
Hache en diamant enchantée|Enchanted diamond axe|فأس ألماس مسحورة|Ascia di diamante incantata|Зачарованный алмазный топор|Hacha de diamante encantada|Verzauberte Diamantaxt
Hache en fer|Iron axe|فأس حديدية|Ascia di ferro|Железный топор|Hacha de hierro|Eisenaxt
Hache en fer enchantée|Enchanted iron axe|فأس حديدية مسحورة|Ascia di ferro incantata|Зачарованный железный топор|Hacha de hierro encantada|Verzauberte Eisenaxt
Houe en diamant|Diamond hoe|مجرفة زراعية ألماسية|Zappa di diamante|Алмазная мотыга|Azada de diamante|Diamanthacke
Jambières en diamant enchantées|Enchanted diamond leggings|سروال ألماس مسحور|Gambiere di diamante incantate|Зачарованные алмазные поножи|Grebas de diamante encantadas|Verzauberte Diamantbeinschutz
Jambières en fer|Iron leggings|سروال حديدي|Gambiere di ferro|Железные поножи|Grebas de hierro|Eisenbeinschutz
Jambières en mailles|Chainmail leggings|سروال زرد|Gambiere di maglia|Кольчужные поножи|Grebas de cota de malla|Kettenbeinschutz
Laine|Wool|صوف|Lana|Шерсть|Lana|Wolle
Laines (blanche, noire, grise ou marron)|Wool (white, black, gray or brown)|صوف (أبيض أو أسود أو رمادي أو بني)|Lana (bianca, nera, grigia o marrone)|Шерсть (белая, чёрная, серая или коричневая)|Lana (blanca, negra, gris o marrón)|Wolle (weiß, schwarz, grau oder braun)
Lanterne|Lantern|فانوس|Lanterna|Фонарь|Farol|Laterne
Lapins crus|Raw rabbit|لحم أرنب نيء|Coniglio crudo|Сырая крольчатина|Conejo crudo|Rohes Kaninchen
Lapis-lazuli|Lapis lazuli|لازورد|Lapislazzuli|Лазурит|Lapislázuli|Lapislazuli
Lingots de fer|Iron ingots|سبائك حديد|Lingotti di ferro|Железные слитки|Lingotes de hierro|Eisenbarren
Lingots d’or|Gold ingots|سبائك ذهب|Lingotti d'oro|Золотые слитки|Lingotes de oro|Goldbarren
Lit|Bed|سرير|Letto|Кровать|Cama|Bett
Livre enchanté|Enchanted book|كتاب مسحور|Libro incantato|Зачарованная книга|Libro encantado|Verzaubertes Buch
Livre et plume|Book and quill|كتاب وريشة|Libro e penna|Книга и перо|Libro y pluma|Buch und Feder
Livres|Books|كتب|Libri|Книги|Libros|Bücher
Montre|Clock|ساعة|Orologio|Часы|Reloj|Uhr
Morues crues|Raw cod|سمك قد نيء|Merluzzi crudi|Сырая треска|Bacalao crudo|Roher Kabeljau
Morues cuites|Cooked cod|سمك قد مطبوخ|Merluzzi cotti|Жареная треска|Bacalao cocinado|Gebratener Kabeljau
Motif de bannière globe|Globe banner pattern|نمط راية الكرة الأرضية|Motivo per stendardo globo|Узор флага «Планета»|Estampado de estandarte globo|Bannervorlage Globus
Moutons crus|Raw mutton|لحم ضأن نيء|Montone crudo|Сырая баранина|Cordero crudo|Rohes Hammelfleisch
Outil en pierre (hache, pelle, pioche ou houe)|Stone tool (axe, shovel, pickaxe or hoe)|أداة حجرية (فأس أو مجرفة أو معول أو محراث)|Attrezzo di pietra (ascia, pala, piccone o zappa)|Каменный инструмент (топор, лопата, кирка или мотыга)|Herramienta de piedra (hacha, pala, pico o azada)|Steinwerkzeug (Axt, Schaufel, Spitzhacke oder Hacke)
Pains|Bread|خبز|Pane|Хлеб|Pan|Brot
Pantalon en cuir|Leather pants|سروال جلدي|Pantaloni di cuoio|Кожаные штаны|Pantalones de cuero|Lederhose
Papiers|Paper|ورق|Carta|Бумага|Papel|Papier
Pastèques|Melons|بطيخ|Angurie|Арбузы|Sandías|Melonen
Pattes de lapin|Rabbit feet|أقدام أرنب|Zampe di coniglio|Кроличьи лапки|Patas de conejo|Kaninchenpfoten
Peaux de lapin|Rabbit hides|جلود أرانب|Pelli di coniglio|Кроличьи шкурки|Pieles de conejo|Kaninchenfelle
Pelle en diamant enchantée|Enchanted diamond shovel|مجرفة ألماس مسحورة|Pala di diamante incantata|Зачарованная алмазная лопата|Pala de diamante encantada|Verzauberte Diamantschaufel
Pelle en fer enchantée|Enchanted iron shovel|مجرفة حديدية مسحورة|Pala di ferro incantata|Зачарованная железная лопата|Pala de hierro encantada|Verzauberte Eisenschaufel
Perle de l’Ender|Ender pearl|لؤلؤة الإندر|Perla di ender|Жемчуг Эндера|Perla de ender|Enderperle
Pierre lumineuse|Glowstone|حجر مضيء|Luminite|Светокамень|Piedra luminosa|Glowstone
Pierres sculptées|Chiseled stone bricks|طوب حجري منحوت|Mattoni di pietra cesellati|Резные каменные кирпичи|Ladrillos de piedra cincelados|Gemeißelte Steinziegel
Pioche en diamant enchantée|Enchanted diamond pickaxe|معول ألماس مسحور|Piccone di diamante incantato|Зачарованная алмазная кирка|Pico de diamante encantado|Verzauberte Diamantspitzhacke
Pioche en fer enchantée|Enchanted iron pickaxe|معول حديدي مسحور|Piccone di ferro incantato|Зачарованная железная кирка|Pico de hierro encantado|Verzauberte Eisenspitzhacke
Plastron en diamant enchanté|Enchanted diamond chestplate|درع صدر ألماس مسحور|Corazza di diamante incantata|Зачарованный алмазный нагрудник|Peto de diamante encantado|Verzauberter Diamantharnisch
Plastron en fer|Iron chestplate|درع صدر حديدي|Corazza di ferro|Железный нагрудник|Peto de hierro|Eisenharnisch
Plastron en mailles|Chainmail chestplate|درع صدر من الزرد|Corazza di maglia|Кольчужный нагрудник|Peto de cota de malla|Kettenharnisch
Plumes|Feathers|ريش|Piume|Перья|Plumas|Federn
Poches d’encre|Ink sacs|أكياس حبر|Sacche d'inchiostro|Чернильные мешки|Sacos de tinta|Tintenbeutel
Poissons tropicaux|Tropical fish|أسماك استوائية|Pesci tropicali|Тропическая рыба|Peces tropicales|Tropenfische
Poissons-globes|Pufferfish|سمك منتفخ|Pesci palla|Иглобрюхи|Peces globo|Kugelfische
Pommes|Apples|تفاح|Mele|Яблоки|Manzanas|Äpfel
Pommes de terre|Potatoes|بطاطا|Patate|Картофель|Patatas|Kartoffeln
Porcs crus|Raw porkchops|لحم خنزير نيء|Maiale crudo|Сырая свинина|Cerdo crudo|Rohes Schweinefleisch
Porcs cuits|Cooked porkchops|لحم خنزير مطبوخ|Maiale cotto|Жареная свинина|Cerdo cocinado|Gebratenes Schweinefleisch
Poudres de redstone|Redstone dust|غبار ريدستون|Polvere di redstone|Красная пыль|Polvo de redstone|Redstone-Staub
Poulets crus|Raw chicken|دجاج نيء|Pollo crudo|Сырая курятина|Pollo crudo|Rohes Hühnchen
Poulets cuits|Cooked chicken|دجاج مطبوخ|Pollo cotto|Жареная курятина|Pollo cocinado|Gebratenes Hühnchen
Quartz du Nether|Nether quartz|كوارتز النذر|Quarzo del Nether|Кварц Незера|Cuarzo del Nether|Netherquarz
Ragoût de lapin|Rabbit stew|يخنة أرنب|Stufato di coniglio|Тушёный кролик|Estofado de conejo|Kaninchenragout
Ragoûts suspects|Suspicious stews|يخنات مشبوهة|Zuppe sospette|Подозрительные рагу|Estofados sospechosos|Seltsame Suppen
Roches|Stone|حجر|Pietra|Камень|Piedra|Stein
Roches polies ou spéléothèmes|Polished stone or dripstone|حجر مصقول أو حجر متدلٍ|Pietra levigata o speleotemi|Полированные камни или натёчник|Piedra pulida o espeleotemas|Polierter Stein oder Tropfstein
Saumons crus|Raw salmon|سلمون نيء|Salmone crudo|Сырой лосось|Salmón crudo|Roher Lachs
Saumons cuits|Cooked salmon|سلمون مطبوخ|Salmone cotto|Жареный лосось|Salmón cocinado|Gebratener Lachs
Scutelles|Scutes|حراشف|Scuti|Щитки|Escamas|Schilde
Seau de lave|Lava bucket|دلو حمم|Secchio di lava|Ведро лавы|Cubo con lava|Lavaeimer
Seau de morue|Bucket of cod|دلو سمك قد|Secchio di merluzzo|Ведро с треской|Cubo con bacalao|Kabeljaueimer
Selle|Saddle|سرج|Sella|Седло|Montura|Sattel
Tableaux|Paintings|لوحات|Quadri|Картины|Cuadros|Gemälde
Tapis|Carpet|سجاد|Tappeti|Ковры|Alfombras|Teppiche
Tartes à la citrouille|Pumpkin pies|فطائر اليقطين|Torte di zucca|Тыквенные пироги|Tartas de calabaza|Kürbiskuchen
Teintures (selon couleur)|Dyes (depending on color)|أصباغ (حسب اللون)|Coloranti (secondo il colore)|Красители (по цвету)|Tintes (según color)|Farbstoffe (je nach Farbe)
Terre cuite colorée ou émaillée|Colored or glazed terracotta|طين نضيج ملون أو مزجج|Terracotta colorata o smaltata|Цветная или глазурованная керамика|Terracota de color o esmaltada|Gefärbte oder glasierte Keramik
Tranches de pastèque scintillante|Glistering melon slices|شرائح بطيخ لامعة|Fette di anguria scintillanti|Сверкающие ломтики арбуза|Rodajas de sandía reluciente|Glitzernde Melonenscheiben
Tunique en cuir|Leather tunic|سترة جلدية|Tunica di cuoio|Кожаная куртка|Túnica de cuero|Lederjacke
Verres|Glass|زجاج|Vetro|Стекло|Cristal|Glas
Verrues du Nether|Nether wart|ثؤلول النذر|Verruca del Nether|Незерский нарост|Verruga del Nether|Netherwarze
Vitres|Glass panes|ألواح زجاجية|Pannelli di vetro|Стеклянные панели|Paneles de cristal|Glasscheiben
Épée en diamant enchantée|Enchanted diamond sword|سيف ألماس مسحور|Spada di diamante incantata|Зачарованный алмазный меч|Espada de diamante encantada|Verzaubertes Diamantschwert
Épée en fer enchantée|Enchanted iron sword|سيف حديدي مسحور|Spada di ferro incantata|Зачарованный железный меч|Espada de hierro encantada|Verzaubertes Eisenschwert
Étiquette|Name tag|بطاقة اسم|Targhetta|Бирка|Etiqueta|Namensschild
`;
const enchantGlossary = `
Protection|Protection|حماية|Protezione|Защита|Protección|Schutz
Protection contre le feu|Fire Protection|حماية من النار|Protezione dal fuoco|Огнеупорность|Protección contra el fuego|Feuerschutz
Chute amortie|Feather Falling|سقوط الريشة|Atterraggio morbido|Невесомость|Caída de pluma|Federfall
Protection contre les explosions|Blast Protection|حماية من الانفجارات|Protezione dalle esplosioni|Взрывоустойчивость|Protección contra explosiones|Explosionsschutz
Protection contre les projectiles|Projectile Protection|حماية من المقذوفات|Protezione dai proiettili|Защита от снарядов|Protección contra proyectiles|Schusssicher
Respiration|Respiration|تنفّس|Respirazione|Подводное дыхание|Respiración|Atmung
Affinité aquatique|Aqua Affinity|ألفة الماء|Affinità all'acqua|Подводник|Afinidad acuática|Wasseraffinität
Épines|Thorns|أشواك|Spine|Шипы|Espinas|Dornen
Agilité aquatique|Depth Strider|مشي الأعماق|Passo anfibio|Подводная ходьба|Agilidad acuática|Wasserläufer
Semelles givrantes|Frost Walker|مشي الصقيع|Passo gelido|Ледоход|Paso helado|Eisläufer
Malédiction du lien éternel|Curse of Binding|لعنة الارتباط|Maledizione del legame|Проклятие несъёмности|Maldición de ligamiento|Fluch der Bindung
Tranchant|Sharpness|حدة|Affilatezza|Острота|Filo|Schärfe
Châtiment|Smite|قصاص|Anatema|Небесная кара|Castigo|Bann
Fléau des arthropodes|Bane of Arthropods|آفة المفصليات|Flagello degli artropodi|Бич членистоногих|Perdición de los artrópodos|Nemesis der Gliederfüßer
Recul|Knockback|ارتداد|Contraccolpo|Отдача|Empuje|Rückstoß
Aura de feu|Fire Aspect|جانب النار|Aspetto di fuoco|Заговор огня|Aspecto ígneo|Verbrennung
Butin|Looting|نهب|Saccheggio|Добыча|Botín|Plünderung
Affilage|Sweeping Edge|حافة جارفة|Lama sferzante|Разящий клинок|Filo arrasador|Schwungkraft
Efficacité|Efficiency|كفاءة|Efficienza|Эффективность|Eficiencia|Effizienz
Toucher de soie|Silk Touch|لمسة الحرير|Tocco di velluto|Шёлковое касание|Toque de seda|Behutsamkeit
Solidité|Unbreaking|متانة|Indistruttibilità|Прочность|Irrompibilidad|Haltbarkeit
Fortune|Fortune|حظ|Fortuna|Удача|Fortuna|Glück
Puissance|Power|قوة|Potenza|Сила|Poder|Stärke
Frappe|Punch|لكمة|Impatto|Откидывание|Retroceso|Schlag
Flamme|Flame|لهب|Fiamma|Горящая стрела|Llama|Flamme
Infinité|Infinity|لانهاية|Infinità|Бесконечность|Infinidad|Unendlichkeit
Chance de la mer|Luck of the Sea|حظ البحر|Fortuna del mare|Морская удача|Suerte marina|Glück des Meeres
Appât|Lure|طُعم|Esca|Приманка|Atracción|Köder
Loyauté|Loyalty|ولاء|Lealtà|Верность|Lealtad|Treue
Empalement|Impaling|اختراق|Impalamento|Пронзатель|Empalamiento|Harpune
Impulsion|Riptide|تيار جارف|Risalita|Тягун|Propulsión acuática|Sog
Canalisation|Channeling|توجيه الصواعق|Canalizzazione|Громовержец|Conductividad|Entladung
Tir multiple|Multishot|إطلاق متعدد|Multishot|Тройной выстрел|Multidisparo|Mehrfachschuss
Perforation|Piercing|ثقب|Perforazione|Пронзающая стрела|Perforación|Durchschuss
Charge rapide|Quick Charge|شحن سريع|Carica rapida|Быстрая перезарядка|Carga rápida|Schnellladen
Raccommodage|Mending|إصلاح|Ripristino|Починка|Reparación|Reparatur
Malédiction de disparition|Curse of Vanishing|لعنة الاختفاء|Maledizione della scomparsa|Проклятие утраты|Maldición de desaparición|Fluch des Verschwindens
Densité|Density|كثافة|Densità|Плотность|Densidad|Dichte
Brèche|Breach|خرق|Breccia|Пробитие|Brecha|Durchbruch
`;
const translationLocales=['en','ar','it','ru','es','de'];
const glossary=Object.fromEntries((glossaryText+tradeGlossary+enchantGlossary).trim().split('\n').filter(Boolean).map(line=>{const [key,...values]=line.split('|');return [key,Object.fromEntries(translationLocales.map((code,i)=>[code,values[i]]))]}));
