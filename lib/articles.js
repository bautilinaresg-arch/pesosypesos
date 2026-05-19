// lib/articles.js
// Para agregar noticias nuevas, copiar el formato de cualquier artículo y agregar al array.
// El campo "date" es la fecha de publicación en formato "DD MMM YYYY".

export const ARTICLES = [
  {
    id: 'licitacion-lecaps',
    tag: 'licitacion',
    tagLabel: 'Licitación',
    title: 'Economía colocó $4,2 billones en Lecaps: la demanda triplicó lo esperado',
    deck: 'El gobierno renovó deuda con buena recepción del mercado. Las tasas se mantuvieron sin cambios respecto a la licitación anterior.',
    date: '16 may 2025',
    time: '09:31',
    section: 'bonos',
    featured: true,
    explain: {
      title: '¿Qué es una licitación de deuda?',
      text: 'Cuando el Estado necesita pesos para pagar sus gastos, sale a "pedirlos prestados" al mercado. Lo hace vendiendo papeles llamados Lecaps o Letras. Los bancos, fondos y ahorristas compran esos papeles a cambio de una tasa de interés. Eso es una licitación.'
    },
    keys: [
      { label: 'Total colocado', value: '$4,2 Bill.' },
      { label: 'Vencimiento renovado', value: '$1,4 Bill.' },
      { label: 'Tasa promedio', value: '3.1%/mes' }
    ],
    body: `<p>El Ministerio de Economía realizó hoy una nueva licitación de <strong>Lecaps</strong> (Letras Capitalizables en Pesos) y logró captar $4,2 billones, una cifra que supera en casi tres veces lo que el gobierno necesitaba renovar en vencimientos de esta semana.</p>
<p>La alta demanda es considerada por analistas como una señal de confianza del mercado en el programa fiscal. Sin embargo, otros economistas señalan que parte de esa demanda proviene de bancos que tienen pocas alternativas para colocar sus pesos a corto plazo.</p>
<p>Las tasas ofrecidas quedaron en torno al <strong>3,1% mensual</strong>, sin cambios respecto a la licitación anterior, lo que el gobierno interpretó como estabilidad en las condiciones de financiamiento.</p>
<p>El resultado permite al Tesoro cubrir los vencimientos de la semana y acumular un excedente de caja, algo que el equipo económico busca sistemáticamente para no depender del Banco Central para financiarse.</p>`,
    disclaimer: 'Esta nota es informativa. No constituye una recomendación de inversión.'
  },
  {
    id: 'soja-reservas',
    tag: 'campo',
    tagLabel: 'Campo',
    title: 'La soja cae en Chicago: qué significa para el dólar y las reservas del país',
    deck: 'Cuando el precio de la soja baja en los mercados internacionales, los productores argentinos pueden esperar para vender. Eso afecta directamente cuántos dólares entran al país.',
    date: '16 may 2025',
    time: '08:14',
    section: 'campo',
    featured: true,
    explain: {
      title: '¿Por qué la soja importa para el dólar argentino?',
      text: 'Argentina es uno de los mayores exportadores de soja del mundo. Cuando los productores venden su cosecha al exterior, los dólares que cobran ingresan al Banco Central. Si la soja baja de precio, los productores pueden decidir esperar para vender — y eso reduce el ingreso de divisas al país.'
    },
    keys: [
      { label: 'Soja CBOT hoy', value: 'USD 369.5' },
      { label: 'Variación', value: '▼ −0.6%' },
      { label: 'Cosecha estimada', value: '52 M/tn' }
    ],
    body: `<p>La soja registró hoy una baja del 0,6% en el mercado de Chicago (CBOT), ubicándose en USD 369,5 por tonelada. La caída se suma a una tendencia de debilidad en los precios agrícolas internacionales impulsada por buenas perspectivas de cosecha en Brasil y Estados Unidos.</p>
<p>Para Argentina, esta dinámica tiene consecuencias directas. El sector agropecuario representa <strong>más del 60% de las exportaciones</strong> del país, y la soja es el principal producto. Cuando el precio cae, muchos productores optan por retener el grano en silos y esperar una recuperación, lo que reduce el ingreso de dólares al sistema financiero.</p>
<p>Desde el Ministerio de Economía no hubo comentarios sobre el impacto en las reservas. Analistas del sector estiman que, de mantenerse los precios actuales, el ingreso de divisas del agro en mayo podría ser entre 8% y 12% inferior a lo proyectado.</p>
<p>La Bolsa de Cereales de Rosario indicó que la cosecha de soja 2024/25 avanza con buen ritmo y estima una producción de 52 millones de toneladas, aunque el volumen final dependerá de las ventas efectivas de los productores.</p>`,
    disclaimer: 'Esta nota es informativa. No constituye asesoramiento financiero ni agropecuario.'
  },
  {
    id: 'brecha-cambiaria',
    tag: 'dolar',
    tagLabel: 'Dólar',
    title: 'Brecha cambiaria en mínimos: qué es, qué la explica y qué dicen los economistas',
    deck: 'La diferencia entre el dólar oficial y los paralelos llegó a su nivel más bajo en años. Explicamos qué significa en términos simples.',
    date: '15 may 2025',
    time: '18:45',
    section: 'dolar',
    featured: true,
    explain: {
      title: '¿Qué es la brecha cambiaria?',
      text: 'En Argentina existen varios tipos de dólar. El "oficial" es el que fija el gobierno. El MEP, el CCL y el blue son formas alternativas de acceder a dólares, generalmente más caras. La "brecha" es la diferencia porcentual entre el dólar oficial y esos otros valores. Si el oficial está en $1.000 y el blue en $1.100, la brecha es del 10%.'
    },
    keys: [
      { label: 'Dólar oficial', value: '$1.148' },
      { label: 'Dólar MEP', value: '$1.232' },
      { label: 'Brecha actual', value: '7.3%' }
    ],
    body: `<p>La diferencia entre el dólar oficial y los tipos de cambio alternativos se redujo esta semana al nivel más bajo desde 2019. La brecha con el dólar MEP se ubica hoy en 7,3%, mientras que con el dólar blue es de 8,4%.</p>
<p>Los economistas tienen lecturas diversas sobre este fenómeno. Para algunos, la baja brecha refleja que el mercado confía en la sostenibilidad del tipo de cambio oficial y en las políticas del gobierno. Para otros, la compresión se explica en parte por restricciones al acceso al dólar oficial que reducen la demanda sobre los tipos alternativos.</p>
<p>Históricamente, una brecha baja facilita el comercio exterior, ya que las empresas tienen menos incentivos para operar en el mercado informal. Sin embargo, también genera debate sobre si el tipo de cambio oficial está "atrasado", es decir, si el peso está más caro de lo que debería frente al dólar.</p>
<p>El Banco Central no realizó declaraciones al respecto. La próxima reunión del directorio, donde podrían definirse ajustes en la política cambiaria, está prevista para el próximo miércoles.</p>`,
    disclaimer: 'Esta nota es informativa. No constituye una recomendación de inversión ni cambio de moneda.'
  },
  {
    id: 'tasa-bcra-baja',
    tag: 'bancos',
    tagLabel: 'Bancos',
    title: 'El BCRA volvió a bajar la tasa: cómo afecta tu plazo fijo, tu crédito y tus ahorros',
    deck: 'Es el cuarto recorte del año. Te explicamos paso a paso qué cambia para quienes tienen plata en el banco o están pensando en pedir un préstamo.',
    date: '15 may 2025',
    time: '14:20',
    section: 'bancos',
    featured: true,
    explain: {
      title: '¿Qué es la "tasa de política monetaria"?',
      text: 'Es la tasa de interés que fija el Banco Central y que sirve de referencia para todo el sistema financiero. Si el BCRA la baja, los bancos suelen bajar también las tasas que pagan por los plazos fijos y las que cobran por los préstamos. Es como el "precio del dinero" en la economía.'
    },
    keys: [
      { label: 'Tasa anterior', value: '35%/año' },
      { label: 'Tasa nueva', value: '32%/año' },
      { label: 'Plazo fijo est.', value: '32.4% TNA' }
    ],
    body: `<p>El Banco Central de la República Argentina (BCRA) redujo hoy su tasa de política monetaria del 35% al 32% anual nominal, el cuarto recorte desde comienzos de año.</p>
<p><strong>¿Qué cambia para quienes tienen plazo fijo?</strong> Los bancos ajustarán a la baja las tasas que ofrecen. Si hoy un plazo fijo a 30 días pagaba cerca del 33% anual, en los próximos días podría ubicarse entre el 30% y el 32%. En términos prácticos, por cada $100.000 depositados a 30 días, el rendimiento mensual bajaría de aproximadamente $2.750 a $2.600.</p>
<p><strong>¿Y para quienes tienen préstamos o tarjetas?</strong> En teoría, los créditos también deberían abaratarse, aunque los bancos no siempre trasladan la baja con la misma velocidad. Vale la pena consultar con cada entidad.</p>
<p>El BCRA fundamentó la decisión en la trayectoria descendente de la inflación y en la necesidad de estimular el crédito al sector privado. Economistas consultados tienen posiciones distintas sobre si la baja es adecuada o prematura dado el nivel de inflación todavía elevado.</p>`,
    disclaimer: 'Esta nota es informativa. Consulte con su banco o asesor financiero antes de tomar decisiones.'
  },
  {
    id: 'bienes-personales',
    tag: 'impuestos',
    tagLabel: 'Impuestos',
    title: 'Bienes Personales: el gobierno actualizó el mínimo no imponible para 2025',
    deck: 'La actualización del piso a partir del cual se paga el impuesto afecta a miles de contribuyentes. Calculamos desde qué patrimonio impacta el cambio.',
    date: '14 may 2025',
    time: '11:00',
    section: 'impuestos',
    featured: true,
    explain: {
      title: '¿Qué es Bienes Personales?',
      text: 'Es un impuesto que pagan las personas que tienen un patrimonio (bienes) que supera cierto valor. Ese valor mínimo a partir del cual se empieza a pagar se llama "mínimo no imponible". Si tus bienes valen menos que ese piso, no pagás nada.'
    },
    keys: [
      { label: 'Mínimo no imponible', value: '$27.000.000' },
      { label: 'Alícuota base', value: '0.5%' },
      { label: 'Vence en', value: 'Jun 2025' }
    ],
    body: `<p>La AFIP actualizó el mínimo no imponible del impuesto a los Bienes Personales para el período fiscal 2024. El nuevo piso quedó establecido en $27.000.000 para el total de bienes en el país.</p>
<p>Esto significa que quienes tengan un patrimonio total (inmuebles, autos, cuentas bancarias, inversiones, etc.) por debajo de ese valor <strong>no pagan el impuesto</strong>. Para quienes superan ese umbral, la escala va desde el 0,5% hasta el 1,75% sobre el excedente, dependiendo del monto total.</p>
<p>La actualización representa un incremento respecto al año anterior, aunque algunos especialistas tributarios señalan que la suba no cubre completamente la inflación acumulada del período, lo que en la práctica implica que más contribuyentes podrían quedar alcanzados por el impuesto.</p>
<p>Los vencimientos para la declaración jurada comienzan en junio de 2025, escalonados según el número de CUIT de cada contribuyente. La AFIP publicó el cronograma completo en su sitio oficial.</p>`,
    disclaimer: 'Esta nota es informativa y de carácter general. Consulte con un contador o asesor impositivo para su caso particular.'
  },
  {
    id: 'ganancias-4ta',
    tag: 'impuestos',
    tagLabel: 'Impuestos',
    title: 'Ganancias 4ª categoría: quiénes pagan y desde qué salario en 2025',
    deck: 'Tras los cambios legislativos de fines de 2024, volvieron a pagar quienes cobran más de cierto mínimo. Te explicamos cómo funciona el cálculo.',
    date: '16 may 2025',
    time: '08:00',
    section: 'impuestos',
    featured: false,
    explain: {
      title: '¿Qué es Ganancias 4ª categoría?',
      text: 'Es el impuesto que pagan los trabajadores en relación de dependencia sobre su salario. No lo pagan todos: solo quienes cobran por encima de cierto mínimo. Se descuenta automáticamente del sueldo a través del empleador.'
    },
    keys: [
      { label: 'Mínimo no imponible', value: '$2.340.000/m' },
      { label: 'Alícuota inicial', value: '5%' },
      { label: 'Aplica desde', value: 'Mayo 2025' }
    ],
    body: `<p>A partir de mayo de 2025, comenzaron a pagar el impuesto a las Ganancias quienes cobran salarios brutos superiores a $2.340.000 mensuales.</p>
<p>Las alícuotas son progresivas: quien está por encima del mínimo no paga el impuesto sobre todo su sueldo, sino solo sobre la porción que excede ese piso. La escala va del 5% para los tramos más bajos hasta el 35% para los ingresos más altos.</p>
<p>El impuesto tiene en cuenta también las cargas de familia: quien tiene hijos o cónyuge a cargo puede deducir montos adicionales que reducen la base imponible. El empleador realiza esos cálculos automáticamente si el empleado presenta la declaración jurada de cargas (Formulario 572).</p>`,
    disclaimer: 'Esta nota es orientativa. Para casos particulares, consulte con su contador o con AFIP.'
  },
  {
    id: 'retenciones-agro',
    tag: 'impuestos',
    tagLabel: 'Retenciones',
    title: 'Debate sobre retenciones al agro: posiciones en juego y contexto fiscal',
    deck: 'Productores y gobierno tienen lecturas opuestas. Presentamos los argumentos de cada lado sin tomar postura.',
    date: '15 may 2025',
    time: '10:00',
    section: 'campo',
    featured: false,
    explain: {
      title: '¿Qué son las retenciones?',
      text: 'Las retenciones son un impuesto a las exportaciones. Cuando un productor vende cereales u otros productos al exterior, el Estado le retiene un porcentaje del valor de esa venta. Son una fuente importante de ingresos fiscales pero generan tensión con el sector agropecuario.'
    },
    keys: [
      { label: 'Retención soja', value: '33%' },
      { label: 'Retención trigo', value: '12%' },
      { label: 'Retención maíz', value: '12%' }
    ],
    body: `<p>El debate sobre las retenciones a las exportaciones agropecuarias volvió a la agenda, con declaraciones cruzadas entre representantes del sector rural y funcionarios del gobierno.</p>
<p>Los productores agropecuarios sostienen que las retenciones reducen la rentabilidad del campo, desincentivan la inversión y consolidan el atraso tecnológico. Piden una baja gradual o eliminación.</p>
<p>Desde el gobierno, los argumentos a favor de mantenerlas señalan que representan entre USD 8.000 y USD 10.000 millones anuales de ingresos fiscales, y que su eliminación en el corto plazo complicaría el equilibrio de las cuentas públicas.</p>
<p>Economistas de distintas corrientes tienen posiciones encontradas. Algunos coinciden con el campo en que distorsionan los precios relativos; otros argumentan que en el contexto fiscal actual su reducción no es viable sin compensación en otras fuentes de ingreso.</p>`,
    disclaimer: 'Esta nota presenta distintas posiciones sobre el tema sin adoptar ninguna. El lector puede formarse su propia opinión.'
  },
  {
    id: 'cedears-explicacion',
    tag: 'acciones',
    tagLabel: 'Cedears',
    title: 'Cedears: qué son, cómo se compran y por qué el dólar afecta tu ganancia',
    deck: 'Una guía simple para entender cómo invertir en empresas como Apple o Amazon desde Argentina y en pesos.',
    date: '15 may 2025',
    time: '16:20',
    section: 'acciones',
    featured: false,
    explain: {
      title: '¿Qué es un Cedear?',
      text: 'Un Cedear es un certificado que te permite comprar, desde Argentina y en pesos, una fracción de una acción de una empresa que cotiza en el exterior, como Apple o MercadoLibre. Su precio en pesos sube si la acción sube en dólares o si el dólar sube en Argentina.'
    },
    keys: [
      { label: 'Cedears disponibles', value: '+200' },
      { label: 'Dólar implícito', value: '~$1.238' },
      { label: 'Mercado', value: 'BYMA' }
    ],
    body: `<p>Los Certificados de Depósito Argentinos (Cedears) permiten a cualquier persona invertir en empresas internacionales sin necesidad de tener una cuenta en el exterior ni dólares físicos. Se compran y venden en pesos en la Bolsa de Buenos Aires (BYMA) a través de cualquier broker o banco que ofrezca el servicio.</p>
<p>El precio de un Cedear en pesos depende de dos factores: el precio de la acción original en dólares y el tipo de cambio implícito. Esto significa que si Apple sube un 5% en Nueva York y el dólar se mantiene estable, tu Cedear de Apple también debería subir aproximadamente un 5% en pesos.</p>
<p>El riesgo principal es la doble exposición: si la acción baja y el dólar también baja, el Cedear puede caer más que la acción original. Los Cedears más operados en Argentina son los de MercadoLibre (MELI), Apple (AAPL), Nvidia (NVDA) y el ETF del índice S&P 500 (SPY).</p>`,
    disclaimer: 'Esta nota es educativa e informativa. Invertir en Cedears implica riesgos. Consulte con un asesor antes de invertir.'
  },
  {
    id: 'ipo-agro',
    tag: 'ipos',
    tagLabel: 'IPO',
    title: 'Una empresa del agro debuta en bolsa: qué es un IPO y cómo participar',
    deck: 'AgroVerde S.A. hará su debut en BYMA el 20 de mayo. Te explicamos qué es una oferta pública inicial y cómo cualquier persona puede suscribir.',
    date: '14 may 2025',
    time: '11:00',
    section: 'ipos',
    featured: false,
    explain: {
      title: '¿Qué es un IPO?',
      text: 'IPO viene del inglés "Initial Public Offering" (Oferta Pública Inicial). Es cuando una empresa privada decide vender parte de sus acciones al público por primera vez en la bolsa. Cualquier persona con cuenta en un broker puede participar.'
    },
    keys: [
      { label: 'Empresa', value: 'AgroVerde S.A.' },
      { label: 'Fecha debut', value: '20 mayo 2025' },
      { label: 'Mercado', value: 'BYMA' }
    ],
    body: `<p>AgroVerde S.A., empresa dedicada al procesamiento y exportación de productos orgánicos del norte argentino, hará su debut en la bolsa BYMA el próximo 20 de mayo. La colocación busca captar $3.500 millones para financiar la expansión de sus plantas de procesamiento en Salta y Tucumán.</p>
<p>El proceso de IPO es regulado por la Comisión Nacional de Valores (CNV). Cualquier inversor con cuenta en un broker habilitado puede suscribir acciones durante el período de oferta, que cierra el 18 de mayo.</p>
<p>Los analistas señalan que la empresa tiene fundamentos sólidos en un sector que se beneficia de la demanda global por alimentos saludables, aunque advierten que los primeros meses de cotización pueden ser volátiles, como suele ocurrir con los debuts bursátiles.</p>`,
    disclaimer: 'Esta nota es informativa. No constituye una recomendación de suscripción. Leer el prospecto completo antes de invertir.'
  },
  {
    id: 'dolar-mep-explicado',
    tag: 'dolar',
    tagLabel: 'Dólar',
    title: 'Dólar MEP: qué es, cómo funciona y quiénes pueden comprarlo',
    deck: 'Una guía completa sobre la forma legal de comprar dólares sin el límite de los USD 200 mensuales.',
    date: '16 may 2025',
    time: '07:00',
    section: 'dolar',
    featured: false,
    explain: {
      title: '¿Qué es el dólar MEP?',
      text: 'El MEP es una forma legal de comprar dólares en Argentina sin el límite de los USD 200 mensuales del dólar oficial. Se hace a través de la compraventa de bonos en pesos y en dólares. Es accesible para cualquier persona con cuenta bancaria y cuenta en un broker.'
    },
    keys: [
      { label: 'Precio hoy', value: '$1.232' },
      { label: 'Variación', value: '▲ +0.31%' },
      { label: 'Brecha c/oficial', value: '7.3%' }
    ],
    body: `<p>El dólar MEP (también llamado "dólar bolsa") es el tipo de cambio que surge de comprar un bono en pesos en la bolsa argentina y venderlo en dólares. La operación es 100% legal y no tiene el límite de USD 200 que tiene el dólar oficial.</p>
<p>El proceso: tener cuenta en un broker habilitado, comprar un bono en pesos —el más usado es el AL30—, esperar el tiempo mínimo de tenencia ("parking") de 24 horas, y luego venderlo en su variante en dólares.</p>
<p>No hay límite de monto, pero sí restricciones: quienes cobraron subsidios estatales o hicieron operaciones con el dólar oficial en los últimos 90 días pueden tener limitaciones para operar. Hay varios brokers gratuitos donde se puede abrir una cuenta de forma 100% online.</p>`,
    disclaimer: 'Esta nota es educativa. Consulte con su broker o asesor financiero para su situación particular.'
  },
  {
    id: 'canasta-basica',
    tag: 'precios',
    tagLabel: 'Precios',
    title: 'Canasta básica alimentaria: cuánto cuesta alimentar a una familia en mayo 2025',
    deck: 'El INDEC publicó los últimos datos. Una familia tipo necesita este monto mínimo para no caer bajo la línea de pobreza.',
    date: '15 may 2025',
    time: '12:00',
    section: 'precios',
    featured: false,
    explain: {
      title: '¿Qué es la canasta básica alimentaria?',
      text: 'Es el cálculo que hace el INDEC para estimar cuánto dinero mínimo necesita una familia para comprar los alimentos básicos. Si una familia gana menos que ese monto, se considera que está en situación de indigencia. Si gana menos que la canasta básica total (que incluye además servicios y otros gastos), está bajo la línea de pobreza.'
    },
    keys: [
      { label: 'CBA familia tipo', value: '$410.000/m' },
      { label: 'CBT familia tipo', value: '$1.020.000/m' },
      { label: 'Variación mensual', value: '+3.2%' }
    ],
    body: `<p>El INDEC publicó esta semana los datos de la Canasta Básica Alimentaria (CBA) y la Canasta Básica Total (CBT) correspondientes a abril de 2025. Una familia tipo compuesta por dos adultos y dos menores necesita un ingreso mínimo de $410.000 para no caer en la indigencia y de $1.020.000 para no estar bajo la línea de pobreza.</p>
<p>Los valores representan un incremento del 3,2% respecto al mes anterior, en línea con la desaceleración inflacionaria que viene registrando el país. En los primeros cuatro meses del año, la canasta acumuló un alza del 22%.</p>
<p>Los rubros que más impactaron en la suba mensual fueron carnes (+4,1%), lácteos (+3,8%) y frutas y verduras (+5,2%). Los productos de almacén como arroz, fideos y aceite registraron incrementos más moderados.</p>`,
    disclaimer: 'Datos provistos por INDEC. Para información actualizada visitar www.indec.gob.ar.'
  }
];

export const TICKER_ITEMS = [
  { label: 'USD OFICIAL', value: '$1.148', change: '▲0.09%', dir: 'up' },
  { label: 'USD MEP', value: '$1.232', change: '▲0.31%', dir: 'up' },
  { label: 'CCL', value: '$1.241', change: '▲0.15%', dir: 'up' },
  { label: 'BLUE', value: '$1.245', change: '▼0.40%', dir: 'down' },
  { label: 'MERVAL', value: '2.847.320', change: '▲1.2%', dir: 'up' },
  { label: 'SOJA CBOT', value: 'USD 369.5', change: '▼0.6%', dir: 'down' },
  { label: 'GD30', value: '62.41', change: '▲0.8%', dir: 'up' },
  { label: 'ORO', value: 'USD 3.225', change: '▲0.3%', dir: 'up' },
  { label: 'RIESGO PAÍS', value: '612', change: '▼8pb', dir: 'down' },
  { label: 'PLAZO FIJO', value: '32.4% TNA', change: '', dir: 'neutral' },
];

export const INDICATORS = [
  { name: 'Dólar MEP', value: '$1.232', change: '+0.31%', dir: 'up' },
  { name: 'Dólar Blue', value: '$1.245', change: '−0.40%', dir: 'down' },
  { name: 'Merval', value: '2.847k', change: '+1.2%', dir: 'up' },
  { name: 'Oro USD/oz', value: '$3.225', change: '+0.3%', dir: 'up' },
  { name: 'Soja CBOT', value: '$369.5', change: '−0.6%', dir: 'down' },
  { name: 'Riesgo País', value: '612', change: '−8 pb', dir: 'down' },
];

export const DOLAR_TABLE = [
  { label: 'Oficial', value: '$1.148', dir: 'neutral' },
  { label: 'MEP (AL30)', value: '$1.232', dir: 'up' },
  { label: 'CCL', value: '$1.241', dir: 'up' },
  { label: 'Blue (informal)', value: '$1.245', dir: 'down' },
  { label: 'Cripto (USDT)', value: '$1.238', dir: 'neutral' },
  { label: 'Tarjeta + impuesto', value: '$1.837', dir: 'neutral' },
  { label: 'Mayorista', value: '$1.143', dir: 'neutral' },
];

export const ONS = [
  { name: 'YPF 2031', sub: 'Ley NY · USD', tir: '7.2%', dir: 'up' },
  { name: 'Pampa 2029', sub: 'Ley ARG · USD', tir: '8.1%', dir: 'up' },
  { name: 'Telecom 2026', sub: 'Ley ARG · USD', tir: '6.8%', dir: 'neutral' },
  { name: 'MSU 2025', sub: 'Ley NY · USD', tir: '9.4%', dir: 'down' },
];

export const CREDITOS_PERSONALES = [
  { banco: 'Banco Nación', tna: '64% TNA', desc: 'Clientes con sueldo acreditado. Hasta $3.000.000. En 60 cuotas.', badge: 'best' },
  { banco: 'Banco Provincia', tna: '71% TNA', desc: 'Clientes y no clientes. Hasta $2.500.000. En 48 cuotas.', badge: null },
  { banco: 'Banco Galicia', tna: '75% TNA', desc: 'Clientes Select. Hasta $5.000.000. Requiere cuenta sueldo.', badge: null },
  { banco: 'Santander', tna: '78% TNA', desc: 'Sin cuenta en el banco. Hasta $2.000.000. En 36 cuotas.', badge: null },
  { banco: 'BBVA', tna: '79% TNA', desc: 'Clientes digitales. Hasta $3.500.000. Acreditación rápida.', badge: null },
  { banco: 'Naranja X', tna: '132% TNA', desc: 'Sin cuenta bancaria requerida. Hasta $800.000. En 24 cuotas.', badge: 'worst' },
];

export const HIPOTECARIOS = [
  { banco: 'Banco Nación', tna: 'UVA + 4.5%', desc: 'Hasta 70% del valor. Plazo máx. 30 años. Requiere cuenta sueldo BNA.', badge: 'best' },
  { banco: 'Banco Hipotecario', tna: 'UVA + 5.0%', desc: 'Primera o segunda vivienda. Hasta $150M. Plazo máx. 20 años.', badge: null },
  { banco: 'Banco Provincia', tna: 'UVA + 5.5%', desc: 'Residentes en PBA. Hasta 75% del valor. Plazo máx. 25 años.', badge: null },
  { banco: 'Banco Galicia', tna: 'UVA + 5.5%', desc: 'Vivienda única y permanente. Hasta $200M. Sin restricción geográfica.', badge: null },
  { banco: 'Santander', tna: 'UVA + 6.0%', desc: 'Clientes con sueldo acreditado. Hasta $250M. Hasta 25 años.', badge: null },
  { banco: 'HSBC', tna: 'UVA + 6.5%', desc: 'Clientes premier. Hasta USD 250.000 equivalente. Plazo máx. 20 años.', badge: null },
];
