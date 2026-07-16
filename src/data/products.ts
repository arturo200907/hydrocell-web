/**
 * Catálogo de productos Hydrocell.
 * Slugs preservados 1:1 del sitio original para no romper URLs indexadas.
 * Todos los textos son los originales del sitio — no editar la redacción.
 */

export interface ProductSection {
  heading: string;
  body: string;
  image?: string;
}

export interface ProductFeature {
  title: string;
  body?: string;
}

export interface ComparisonTable {
  title: string;
  ourLabel: string;
  competitorLabel: string;
  rows: { label: string; ours: boolean; competitor: boolean }[];
}

export interface Product {
  slug: string;
  name: string;
  category: "Agua hidrogenada" | "Terapia respiratoria" | "Bienestar y relajación";
  tagline: string;
  description: string;
  image: string;
  featured?: boolean;
  sections: ProductSection[];
  features?: { heading: string; items: ProductFeature[] };
  comparison?: ComparisonTable;
  video?: { youtube?: string; vimeo?: string };
  ctaHeadline: string;
  ctaSub?: string;
}

export const products: Product[] = [
  {
    slug: "hidrogenador_agua",
    name: "Hidrogenador de agua",
    category: "Agua hidrogenada",
    tagline:
      "¡Vive la experiencia del agua hidrogenada, fresca y pura, al instante en tu hogar!",
    description:
      "Transforma el agua de tu cocina en agua hidrogenada pura y fresca con la tecnología de Hydrocell. Fácil, rápido y siempre a tu alcance.",
    image: "/images/products/hidrogenador_agua.png",
    featured: true,
    sections: [
      {
        heading:
          "Convierte cada vaso de agua en una fuente de bienestar con tu hidrogenador Hydrocell",
        body: "Transforma el agua de tu cocina en agua hidrogenada pura y fresca con la tecnología de Hydrocell. Fácil, rápido y siempre a tu alcance.\n\nCon un diseño práctico y pensado para tu día a día, Hydrocell te ofrece una forma innovadora de disfrutar agua de calidad superior en casa, sin complicaciones y en tiempo real.",
      },
      {
        heading:
          "¿Ya disfrutas de agua purificada en casa? ¿Te gustaría transformarla en agua hidrogenada y antioxidante?",
        body: "Hydrocell es el complemento perfecto: remineraliza, alcaliniza y enriquece tu agua con hidrógeno molecular en tiempo real, cuidando tu salud y energía desde el primer sorbo.\n\nPráctico, discreto y con mínimo mantenimiento anual, se integra fácilmente a tu purificador actual.\n\nSi no tienes un sistema de purificación de calidad, prueba Hydrocell Premium, que combina purificación e hidrogenación en un solo equipo.",
      },
      {
        heading: "¿Por qué elegir agua hidrogenada para tu bienestar?",
        body: "El hidrógeno es un antioxidante natural extremadamente poderoso que combate los radicales libres, reduciendo el estrés oxidativo, uno de los principales responsables del envejecimiento prematuro y de numerosas enfermedades.\n\nGracias a su tamaño microscópico —el elemento más pequeño de la naturaleza—, el hidrógeno llega a lugares donde otros antioxidantes no pueden, como el cerebro y las mitocondrias de tus células, ayudando a proteger y revitalizar tu organismo desde dentro.",
      },
    ],
    features: {
      heading: "Características",
      items: [
        {
          title: "Hidratación Óptima para tu Día a Día",
          body: "Convierte tu agua corriente en agua rica en minerales y altamente beneficiosa para tu organismo. Ideal para zonas con agua dura, garantizando un sabor más puro y saludable.",
        },
        {
          title: "Poder Antioxidante Extraordinario",
          body: "Enriquece tu agua con un alto nivel de hidrógeno (1200–1500 ppb) y un potencial Red-Ox muy negativo, ayudando a combatir radicales libres y potenciando tu bienestar desde el primer sorbo.",
        },
        {
          title: "Instalación Rápida y Mantenimiento Mínimo",
          body: "Diseñado para una puesta en marcha sencilla y sin complicaciones, con mantenimiento anual mínimo que mantiene tu equipo siempre listo y funcionando al máximo.",
        },
        {
          title: "Tecnología de Vanguardia",
          body: "Electrólisis SPE de titanio y platino con membrana PEM, separando hidrógeno y oxígeno completamente. Además, el dispositivo WCA transforma tu agua en agua vitalizada, más hidratante y de sabor excepcionalmente agradable.",
        },
      ],
    },
    video: { youtube: "ZMhfEdBk6P0" },
    ctaHeadline: "¿Listo para transformar tu agua y tu bienestar?",
    ctaSub:
      "Disfruta hoy mismo del poder del hidrogenador Hydrocell y siente la diferencia desde el primer vaso de agua: más energía, hidratación y salud al instante.",
  },
  {
    slug: "spray_hidrogenador",
    name: "Spray hidrogenador",
    category: "Bienestar y relajación",
    tagline: "Agua hidrogenada sobre tu piel, mucho más que hidratación.",
    description:
      "El spray hidrogenador HUNZA te descubre un nuevo sistema de hidratación y protección para tu piel con el agua hidrogenada. El agua hidrogenada es un potente antioxidante que ayuda a reducir el nivel de estrés oxidativo de nuestra piel.",
    image: "/images/products/spray_hidrogenador.jpg",
    featured: true,
    sections: [
      {
        heading:
          "¿Sabes cuáles son los beneficios de aplicar agua hidrogenada sobre la piel?",
        body: "✓ Antioxidante: protege la piel del envejecimiento.\n\n✓ Hidratante: aporta frescura y suavidad.\n\n✓ Antiedad: mantiene firmeza y juventud.\n\n✓ Limpieza profunda: elimina impurezas.\n\n✓ Brillo natural: realza la luminosidad.\n\n✓ Antiinflamatorio: calma irritaciones.\n\n✓ Antibacteriano: ayuda a prevenir el acné.",
      },
      {
        heading: "Usos del spray hidrogenador",
        body: "✱ Limpieza profunda: elimina impurezas y prepara la piel para recibir nutrientes.\n\n✱ Hidratación intensa: mantiene tu piel fresca y suave durante todo el día.\n\n✱ Escudo antioxidante: protege contra los radicales libres y el envejecimiento prematuro.\n\n✱ Fijación perfecta: ayuda a prolongar la duración del maquillaje con un acabado natural.\n\n✱ Luminosidad al instante: potencia el brillo y la vitalidad de tu piel.\n\n✱ Cuidado reparador: alivia molestias cutáneas y favorece una piel más saludable.",
      },
      {
        heading: "Ventajas del spray hidrogenador",
        body: "➔ Fácil y práctico: solo llénalo con agua mineral sin cloro, cárgalo ¡y listo para usar!\n\n➔ Agua más saludable: hidrogenada al instante gracias a su avanzado sistema de electrólisis.\n\n➔ Innovación garantizada: diseñado con la más reciente tecnología de nebulización.\n\n➔ Uso intuitivo: un solo botón para activar todos sus beneficios.\n\n➔ Comodidad total: incluye batería recargable, cable Mini USB y elegante bolsa de franela.\n\n➔ Ultraportátil: tan compacto que cabe perfectamente en la palma de tu mano.",
      },
      {
        heading: "Sencillo de usar",
        body: "Para utilizarlo sólo hay que nebulizar y rociar el agua hidrogenada sobre la superficie de la piel. Es muy sencillo de utilizar, sólo hay que deslizar el botón y… ¡ Listo !",
      },
    ],
    ctaHeadline: "¿Ya sentiste el poder del hidrógeno en tu piel?",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "ducha_terapeutica",
    name: "Ducha terapéutica",
    category: "Bienestar y relajación",
    tagline: "El cuidado suave y eficaz que tu piel sensible merece",
    description:
      "La ducha ideal para pieles atópicas: agua libre de cloro que alivia la irritación de la piel y reduce la caída del cabello.",
    image: "/images/products/ducha_terapeutica.png",
    featured: true,
    sections: [
      {
        heading: "El poder calmante de la lavanda francesa en cada ducha.",
        body: "El cartucho libera un flujo constante de aceite esencial natural de lavanda, que ayuda a relajar el cuerpo, reducir el estrés y equilibrar el metabolismo. Tras cada ducha, el baño se impregna con su delicado aroma. Incluso los bebés y niños disfrutan más del momento gracias a sus suaves efectos calmantes.",
      },
      {
        heading: "Reduce tu consumo de agua hasta en un 50%.",
        body: "Disfruta la misma presión que una ducha convencional consumiendo hasta un 50% menos de agua. En hogares con baja presión, nuestra ducha terapéutica aumenta el caudal para una experiencia superior. Gracias a su innovadora placa con microperforaciones, cada gota se siente más suave y sedosa, haciendo de tu ducha un momento mucho más agradable.",
      },
      {
        heading: "Devuelve a tu piel su elasticidad y frescura natural.",
        body: "Nuestra ducha para pieles atópicas revitaliza, protege y rejuvenece gracias al aporte constante de vitamina C y colágeno en el agua. Durante la ducha, los poros se dilatan y facilitan su absorción. El colágeno actúa reduciendo la profundidad de las arrugas, mientras que la vitamina C aporta firmeza y luminosidad. El resultado: una piel más hidratada, suave y radiante, sin necesidad de cremas después de ducharte.",
      },
      {
        heading: "Reduce la cal y el cloróxido y mejora la calidad del agua.",
        body: "Dos potentes imanes actúan directamente sobre el agua de la ducha, reduciendo el tamaño de sus moléculas para hacerla más hidratante. Esta acción también disminuye la cal que afecta negativamente a la piel y al cabello, obteniendo un agua más blanda y con mayor poder limpiador. Al mismo tiempo, los imanes ayudan a frenar el crecimiento de bacterias en el baño. Su almohadilla filtrante completa el proceso eliminando gran parte de las impurezas, sedimentos y reduciendo la cantidad de cloro presente en el agua, lo que mejora aún más su calidad y suavidad.",
      },
    ],
    ctaHeadline: "Siente en tu piel el poder revitalizante del hidrógeno",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "hidrogenador_portati",
    name: "Hidrogenador portátil",
    category: "Agua hidrogenada",
    tagline:
      "“La ciencia que transforma tu salud: el poder de las nanopartículas de hidrógeno en cada célula.”",
    description:
      "Con el hidrogenador portátil Hidrolux disfrutas agua hidrogenada pura, compacta y elegante, lista para acompañarte en el trabajo, el gimnasio o tus viajes.",
    image: "/images/products/hidrogenador_portati.png",
    featured: true,
    sections: [
      {
        heading:
          "Hidratación inteligente donde vayas: en la oficina, en el gym, de viaje o en tu día a día.",
        body: "No te conformes con estar bien, siente cada día más vitalidad. Con el hidrogenador portátil Hidrolux disfrutas agua hidrogenada pura, compacta y elegante, lista para acompañarte en el trabajo, el gimnasio o tus viajes. Su agua hiperhidratante penetra mejor en tus células, combate el estrés oxidativo y favorece la absorción de nutrientes y la depuración natural del organismo. Además, apoya la salud cerebral y es un aliado en la prevención de enfermedades neurodegenerativas. Ideal para deportistas, acelera la recuperación, reduce el ácido láctico y potencia el rendimiento. Más que agua, energía y bienestar en cada sorbo.",
      },
      {
        heading: "Características del hidrogenador portátil",
        body: "✅ Máxima potencia de hidrógeno: hasta 5.000 ppb en solo 10 minutos.\n✅ Agua hiperhidratante y antioxidante, activa por más de 1 hora.\n✅ Tecnología premium: membrana PEM con platino y electrodos de titanio libres de metales tóxicos.\n✅ Compacto, portátil y sin fugas, ideal para llevar a cualquier parte.\n✅ Batería recargable por USB, larga duración y cero complicaciones.\n✅ Versatilidad total: úsalo con vaso Tritán, botella de hasta 2L o con el kit de inhalación.\n✅ Diseño elegante y resistente, fabricado con materiales de alta gama.",
      },
      {
        heading: "Lo que lo hace único",
        body: "- 5.000 ppb en solo 10 minutos, hasta 6 veces más que otros equipos.\n\n- Separación pura de hidrógeno, sin oxígeno ni gases dañinos.\n\n- Efecto prolongado, el hidrógeno se mantiene activo más de 1 hora.\n\n- Vaso ultra resistente, diseñado para soportar altas presiones.\n\n- Recubrimiento de platino en electrodos y membrana PEM para máxima calidad.\n\n- Nanoburbujas de hidrógeno, más soluble y estable en el agua.",
      },
    ],
    ctaHeadline: "Siente en tu piel el poder revitalizante del hidrógeno",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "gafas_t_rmicas_de_re",
    name: "Gafas térmicas de relajación",
    category: "Bienestar y relajación",
    tagline:
      "Gafas térmicas de relajación ocular para terapia de respiración",
    description:
      "Revitaliza tu mirada con el masajeador ocular con calor, vibración y tecnología de hidrógeno, que hidrata, reduce la fatiga visual y mejora la circulación. Su diseño portátil y plegable te permite disfrutar de una relajación profunda y natural donde quieras.",
    image: "/images/products/gafas_t_rmicas_de_re.png",
    sections: [
      {
        heading: "Ventajas principales",
        body: "- Hidratación profunda: la tecnología inspirada en el hidrógeno ayuda a mantener la humedad natural de los ojos.\n- Calor terapéutico (40°C–43°C): estimula la circulación y reduce ojeras y fatiga visual.\n- Relajación total: combina vibración y presión de aire para aliviar el estrés ocular.\n- Experiencia personalizada: incluye conexión Bluetooth para música relajante.\n- Diseño portátil y plegable: llévalo contigo a la oficina, viajes o donde necesites bienestar.",
      },
    ],
    ctaHeadline: "¿Quieres vivir más saludablemente?",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "filtro_purificador",
    name: "Filtro purificador de agua alcalina",
    category: "Agua hidrogenada",
    tagline: "Fuente Biomineral: transforma tu agua en salud y vitalidad.",
    description:
      "Con su sistema de 10 etapas de filtración, obtendrás agua equilibrada, purificada, ligeramente alcalina, ionizada y energizada con Chi, Kundalini y Fuerza Vital.",
    image: "/images/products/filtro_purificador.png",
    sections: [
      {
        heading: "Filtro purificador de agua alcalina",
        body: "Fuente Biomineral: transforma tu agua en salud y vitalidad. Con su sistema de 10 etapas de filtración, obtendrás agua equilibrada, purificada, ligeramente alcalina, ionizada y energizada con Chi, Kundalini y Fuerza Vital.\n\n✅ Sin instalación, lista para usar.\n✅ Elimina 99,99% de cloro, metales pesados, bacterias, virus, flúor y nitratos.\n✅ Libre de microplásticos y BPA.\n✅ Depósito de cristal azul de 11L.\n✅ Incluye filtros para 1-2 años.\n\nIdeal para hogares, oficinas y comercios. Salud, ahorro y pureza en cada vaso.",
      },
    ],
    ctaHeadline: "¿Quieres vivir más saludablemente?",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "jarra_de_agua_alca",
    name: "Jarra de agua alcalina",
    category: "Agua hidrogenada",
    tagline:
      "El agua alcalina ayuda a equilibrar el pH del cuerpo, favorece la eliminación de toxinas y contribuye a prevenir desequilibrios que afectan la salud.",
    description:
      "Sistema único de filtrado de 9 etapas: pH equilibrado hasta 9,5, rico en magnesio, alto poder antioxidante y agua estructurada de rápida absorción celular.",
    image: "/images/products/jarra_de_agua_alca.png",
    sections: [
      {
        heading: "Sistema único de filtrado de 9 etapas",
        body: "- pH equilibrado hasta 9,5, para ayudar a mantener el equilibrio natural del cuerpo.\n\n- Rico en magnesio, un mineral esencial que favorece la energía y el rendimiento físico.\n\n- Alto poder antioxidante (hasta –600 mV) que ayuda a combatir el estrés oxidativo.\n\n- Agua estructurada, de rápida absorción celular para una hidratación más eficiente.\n\n- Elimina hasta el 99,9% de cloro, bacterias, pesticidas y fluoruros.\n\n- Sabor puro y refrescante, ideal para beber y cocinar.",
      },
      {
        heading: "Obtén agua pura, vital y saludable en solo 5 minutos",
        body: "Disfruta de un agua de calidad superior gracias al sistema de filtrado exclusivo de Hydrocell, con una duración de hasta 1.100 litros. Mantener una vida sana y equilibrada nunca fue tan fácil.\n\nLa jarra alcalina Hydrocell está fabricada con materiales 100% libres de BPA, garantizando seguridad, pureza y respeto por tu salud.\n\nAdemás, su mantenimiento es rápido y sencillo. El indicador inteligente de cambio de filtro te avisa justo a tiempo para asegurar que el agua conserve siempre sus propiedades alcalinas, minerales y antioxidantes.",
      },
      {
        heading: "Beneficios de beber agua alcalina",
        body: "- Aumenta la hidratación de nuestro cuerpo y mejora la hidratación de la piel.\n- Es ideal para combatir la retención de líquidos.\n- Nos ayuda a la desintoxicación de nuestro organismo.\n- Mejora el metabolismo y ayuda a la absorción de los alimentos.\n- Ayuda a recomponer el ph de nuestro cuerpo.\n- Ayuda a la prevención de algunas patologías.",
      },
    ],
    features: {
      heading: "Características que hacen única tu jarra alcalina Hydrocell",
      items: [
        {
          title: "pH de hasta 9.5",
          body: "Gracias a su equilibrio de minerales esenciales, obtienes un agua naturalmente alcalina que favorece el bienestar general y una hidratación superior.",
        },
        {
          title: "Alto poder antioxidante",
          body: "Su avanzada tecnología neutraliza los radicales libres, ayudando a prevenir el envejecimiento celular y aportando más energía día a día.",
        },
        {
          title: "Agua estructurada de mejor absorción",
          body: "El agua pasa por un proceso que mejora su estructura molecular, permitiendo una absorción más eficiente en cada célula de tu cuerpo.",
        },
        {
          title: "Elimina impurezas y contaminantes",
          body: "Remueve hasta el 99.9% de cloro, bacterias, pesticidas y metales pesados, asegurando un agua más pura y saludable para tu familia.",
        },
        {
          title: "Ideal para beber y cocinar",
          body: "Su pureza y sabor natural hacen que cada sorbo y cada plato se sienta más fresco, potenciando el gusto y la calidad de tus alimentos.",
        },
        {
          title: "Apoya tu bienestar y salud",
          body: "Contribuye a reducir el estrés oxidativo y a equilibrar los niveles de acidez en el organismo, fortaleciendo tu sistema y mejorando tu bienestar diario.",
        },
      ],
    },
    comparison: {
      title: "Comparativa de componentes del filtro",
      ourLabel: "Hydrocell",
      competitorLabel: "Jarra más vendida en Colombia",
      rows: [
        { label: "Carbón activado natural", ours: true, competitor: true },
        { label: "Carbón con plata purificada", ours: true, competitor: false },
        { label: "Esferas biocerámicas", ours: true, competitor: false },
        { label: "Mineral Somelite", ours: true, competitor: false },
        { label: "Arena de coral enriquecida con magnesio", ours: true, competitor: false },
        { label: "Campo magnético integrado", ours: true, competitor: false },
        { label: "Arena coralina purificada", ours: true, competitor: false },
        { label: "Piedra mineral ionizada", ours: true, competitor: false },
        { label: "Arena de sílice activada", ours: true, competitor: false },
      ],
    },
    ctaHeadline: "¿Listo para transformar tu agua y tu bienestar?",
    ctaSub:
      "Disfruta hoy mismo del poder del hidrogenador Hydrocell y siente la diferencia desde el primer vaso de agua: más energía, hidratación y salud al instante.",
  },
  {
    slug: "martillo_relajante",
    name: "Martillo relajante para terapia H+",
    category: "Bienestar y relajación",
    tagline: "Martillo relajante para terapia de hidrógeno",
    description:
      "El Martillo Relajante de Terapia con Hidrógeno es tu aliado perfecto para renovar cuerpo y mente. Su tecnología avanzada combina vibración terapéutica y beneficios del hidrógeno para relajar los músculos, mejorar la respiración y liberar tensiones en minutos.",
    image: "/images/products/martillo_relajante.png",
    sections: [
      {
        heading: "Renueva cuerpo y mente",
        body: "El Martillo Relajante de Terapia con Hidrógeno es tu aliado perfecto para renovar cuerpo y mente. Su tecnología avanzada combina vibración terapéutica y beneficios del hidrógeno para relajar los músculos, mejorar la respiración y liberar tensiones en minutos.\n\nActúa profundamente sobre el cuerpo, favoreciendo la circulación y oxigenación celular, mientras promueve una respiración más limpia y equilibrada. Ideal para deportistas, personas con estrés o quienes buscan bienestar natural desde casa.\n\nCon un diseño ergonómico y potente, el Martillo Relajante te ofrece una experiencia profesional de masaje y respiración consciente en cada uso. Déjate envolver por su poder y siente cómo la energía vuelve a fluir.",
      },
      {
        heading: "Ventajas principales",
        body: "- Alivia tensiones y relaja los músculos en minutos.\n\n- Mejora la respiración y la oxigenación celular.\n\n- Revitaliza el cuerpo y reduce la fatiga.\n\n- Estimula la circulación y el bienestar general.\n\n- Diseño ergonómico, potente y fácil de usar.\n\n- Ideal para uso diario en casa o después del ejercicio.",
      },
    ],
    ctaHeadline: "¿Quieres vivir más saludablemente?",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "dispensadora_agua_hi",
    name: "Dispensador de agua hidrogenada corporativo",
    category: "Agua hidrogenada",
    tagline: "Dispensador de agua hidrogenada",
    description:
      "La dispensadora de agua hidrogenada HYDROCELL representa el futuro de la hidratación inteligente, combinando tecnología avanzada con bienestar natural.",
    image: "/images/products/dispensadora_agua_hi.png",
    sections: [
      {
        heading: "El futuro de la hidratación inteligente",
        body: "La dispensadora de agua hidrogenada HYDROCELL representa el futuro de la hidratación inteligente, combinando tecnología avanzada con bienestar natural.\n\nCapaz de generar hasta 10 litros por minuto y conectarse directamente a una fuente de agua local, este innovador sistema transforma el agua común en una fuente poderosa de antioxidantes que favorecen el rendimiento físico, la claridad mental y la salud celular.\n\nSu consumo regular contribuye a reducir la inflamación y los efectos del envejecimiento, al tiempo que fortalece el sistema inmunológico y promueve la recuperación y la vitalidad.\n\nIdeal para corporaciones, gimnasios o centros de salud, esta maquina genera más que agua: genera energía, pureza y bienestar en cada gota.",
      },
      {
        heading: "Ventajas principales",
        body: "- Hidratación avanzada con agua rica en hidrógeno y antioxidantes naturales.\n\n- Mejor rendimiento físico y recuperación más rápida después del ejercicio.\n\n- Mayor claridad mental y reducción del estrés oxidativo.\n\n- Apoyo al sistema inmunológico y al equilibrio del colesterol.\n\n- Propiedades antienvejecimiento y promoción del bienestar general.",
      },
    ],
    ctaHeadline: "¿Quieres vivir más saludablemente?",
    ctaSub: "Empieza hoy con Hydrocell",
  },
  {
    slug: "careta_de_terapias_f",
    name: "Careta para terapia con hidrógeno",
    category: "Terapia respiratoria",
    tagline: "Careta de terapias faciales y pulmonares",
    description:
      "La careta Hydrocell es tu aliada de belleza y salud en un solo dispositivo: combina terapias faciales y respiratorias usando tecnología de vanguardia de hidrógeno.",
    image: "/images/products/careta_de_terapias_f.png",
    sections: [
      {
        heading: "Belleza y salud en un solo dispositivo",
        body: "La careta Hydrocell es tu aliada de belleza y salud en un solo dispositivo: combina terapias faciales y respiratorias usando tecnología de vanguardia de hidrógeno.\n\nSu diseño ergonómico cubre rostro y vías respiratorias, permitiéndote inhalar vapor rico en antioxidantes mientras tu piel recibe los beneficios regenerativos: limpieza profunda, hidratación superior y efecto anti-age.\n\nPerfecta para quien busca lucir radiante y mejorar su bienestar pulmonar sin químicos agresivos.\n\n¡Pontela y respira juventud!",
      },
      {
        heading: "Ventajas principales",
        body: "- Rejuvenece y revitaliza la piel gracias al poder antioxidante del hidrógeno, que combate el envejecimiento celular y mejora la luminosidad.\n\n- Favorece la salud pulmonar, purificando las vías respiratorias y mejorando la oxigenación.\n\n- Estimula la regeneración celular, ayudando a reparar y fortalecer la piel desde adentro.\n\n- Ofrece una experiencia segura, natural y no invasiva, sin químicos ni efectos secundarios.\n\n- Diseño ergonómico y versátil, ideal para combinar bienestar facial y respiratorio en una sola terapia.",
      },
    ],
    ctaHeadline: "¿Quieres más información?",
    ctaSub: "¡Contáctanos!",
  },
  {
    slug: "camara_fot_nica",
    name: "Cámara fotónica de terapia de hidrógeno",
    category: "Terapia respiratoria",
    tagline: "Cámara fotónica para terapia de hidrógeno",
    description:
      "Cámara de última generación diseñada para potenciar la terapia de hidrógeno a niveles nunca antes vistos: luz fotónica de alta precisión combinada con la energía regeneradora del hidrógeno molecular.",
    image: "/images/products/camara_fot_nica.jpg",
    sections: [
      {
        heading: "Energía pura. Regeneración total.",
        body: "Descubre nuestra camara de última generación diseñada para potenciar la terapia de hidrógeno a niveles nunca antes vistos. Su avanzada tecnología combina luz fotónica de alta precisión con la energía regeneradora del hidrógeno molecular, estimulando los procesos celulares, mejorando la oxigenación y acelerando la recuperación natural del cuerpo.\n\nIdeal para centros de bienestar, clínicas regenerativas y usuarios que buscan longevidad y vitalidad, Hydrocell Photon ofrece una experiencia segura, eficiente y profundamente revitalizante.\n\nEnergía pura. Regeneración total. Bienestar desde la célula.",
      },
      {
        heading: "Ventajas principales",
        body: "- Aumenta la energía celular y mejora el rendimiento físico y mental.\n\n- Neutraliza radicales libres, reduciendo el envejecimiento celular.\n\n- Mejora la circulación y oxigenación del organismo.\n\n- Disminuye inflamación, dolor y estrés de forma natural.\n\n- Acelera la regeneración de tejidos y la recuperación muscular.\n\n- No invasiva, segura y fácil de usar.",
      },
    ],
    video: { vimeo: "1133223727" },
    ctaHeadline: "¿Quieres más información?",
    ctaSub: "¡Contáctanos!",
  },
  {
    slug: "mascara_terapia",
    name: "Máscara para terapia facial y respiratoria",
    category: "Terapia respiratoria",
    tagline: "Máscara de terapia facial y respiratoria con hidrógeno",
    description:
      "Tecnología avanzada para rejuvenecer tu piel y revitalizar tu respiración: combina los beneficios del hidrógeno molecular con la fototerapia LED multicolor.",
    image: "/images/products/mascara_terapia.png",
    sections: [
      {
        heading: "Rejuvenece tu piel y revitaliza tu respiración",
        body: "Tecnología avanzada para rejuvenecer tu piel y revitalizar tu respiración.\n\nLa Máscara de Terapia Facial y Respiratoria con Hidrógeno combina los beneficios del hidrógeno molecular con la fototerapia LED multicolor, ofreciendo una experiencia de bienestar integral. Este innovador dispositivo actúa sobre el rostro y las vías respiratorias, ayudando a reducir el estrés oxidativo, mejorar la oxigenación celular y rejuvenecer la piel desde adentro hacia afuera.",
      },
      {
        heading: "Ventajas principales",
        body: "- Efecto antioxidante profundo: el hidrógeno neutraliza los radicales libres responsables del envejecimiento.\n\n- Respiración revitalizada: favorece la limpieza pulmonar y mejora la oxigenación del cuerpo.\n\n- Cuidado facial profesional: tecnología ergonómica, segura y cómoda, ideal para uso en casa o en centros estéticos.\n\n- Resultados visibles: piel más luminosa, firme y equilibrada desde las primeras sesiones.",
      },
    ],
    ctaHeadline: "¿Quieres más información?",
    ctaSub: "¡Contáctanos!",
  },
];

export const getProduct = (slug: string) =>
  products.find((p) => p.slug === slug);

export const productCategories = [
  "Agua hidrogenada",
  "Terapia respiratoria",
  "Bienestar y relajación",
] as const;
