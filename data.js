// data.js — datos de muestra completos P01-P12
const DATA = {
  participants: [
    { id:'P01', edad:20, genero:'F', uni:'UNAM',  ciudad:'CDMX', apps:['CoDi','SPEI','Mercado Pago'] },
    { id:'P02', edad:22, genero:'M', uni:'UAM',   ciudad:'CDMX', apps:['BBVA Móvil','CoDi'] },
    { id:'P03', edad:21, genero:'F', uni:'UANL',  ciudad:'MTY',  apps:['Clip','Spin by OXXO'] },
    { id:'P04', edad:23, genero:'M', uni:'UDG',   ciudad:'GDL',  apps:['Kueski Pay','Nu'] },
    { id:'P05', edad:19, genero:'F', uni:'IBERO',  ciudad:'CDMX', apps:['Apple Pay','Nu'] },
    { id:'P06', edad:24, genero:'M', uni:'TEC',   ciudad:'MTY',  apps:['CoDi','Mercado Pago'] },
    { id:'P07', edad:20, genero:'F', uni:'UNAM',  ciudad:'CDMX', apps:['Spin by OXXO','BBVA Móvil'] },
    { id:'P08', edad:22, genero:'M', uni:'IPN',   ciudad:'CDMX', apps:['Nu','CoDi'] },
    { id:'P09', edad:21, genero:'F', uni:'UDG',   ciudad:'GDL',  apps:['Mercado Pago','Kueski Pay'] },
    { id:'P10', edad:23, genero:'M', uni:'UANL',  ciudad:'MTY',  apps:['SPEI','Clip'] },
    { id:'P11', edad:19, genero:'F', uni:'TEC',   ciudad:'GDL',  apps:['Apple Pay','Nu'] },
    { id:'P12', edad:22, genero:'M', uni:'UAM',   ciudad:'CDMX', apps:['CoDi','Mercado Pago','SPEI'] },
  ],

  findings: [
    { id:'F01', pid:'P01', dim:'utilidad',    texto:'Pagar con el celular es más rápido que buscar billetes en la mochila, sobre todo en la fila del comedor.', fuente:'Entrevista 1', fecha:'2024-09-10' },
    { id:'F02', pid:'P03', dim:'utilidad',    texto:'Ya no cargo efectivo desde que descubrí que casi todos los puestos del tianguis aceptan QR.',              fuente:'Observación 2', fecha:'2024-09-12' },
    { id:'F03', pid:'P06', dim:'utilidad',    texto:'El problema es cuando la señal falla y no puedes pagar nada digital. Ahí el efectivo gana.',                fuente:'Entrevista 3', fecha:'2024-09-15' },
    { id:'F04', pid:'P09', dim:'utilidad',    texto:'Con Mercado Pago divido la cuenta al instante. Antes eso era un problema enorme.',                           fuente:'Observación 4', fecha:'2024-09-17' },
    { id:'F05', pid:'P11', dim:'utilidad',    texto:'Apple Pay en la tienda de la universidad es rapidísimo, pero solo funciona ahí.',                            fuente:'Entrevista 5', fecha:'2024-09-19' },
    { id:'F06', pid:'P02', dim:'confianza',   texto:'Confío en BBVA porque si algo sale mal sé que el banco me va a responder. Con una app desconocida no.',     fuente:'Entrevista 6', fecha:'2024-09-10' },
    { id:'F07', pid:'P05', dim:'confianza',   texto:'El candado verde y el nombre del banco en la pantalla me dicen que es seguro. Sin eso no pago.',             fuente:'Entrevista 7', fecha:'2024-09-12' },
    { id:'F08', pid:'P08', dim:'confianza',   texto:'Nu me mandó notificación del cargo al instante. Eso me da mucha tranquilidad.',                              fuente:'Observación 8', fecha:'2024-09-14' },
    { id:'F09', pid:'P10', dim:'confianza',   texto:'El efectivo nunca falla. Con lo digital siempre hay una duda de si llegó o no.',                             fuente:'Entrevista 9', fecha:'2024-09-16' },
    { id:'F10', pid:'P12', dim:'confianza',   texto:'CoDi tiene el logo del Banco de México. Eso me genera más confianza que otras apps.',                        fuente:'Entrevista 10', fecha:'2024-09-18' },
    { id:'F11', pid:'P01', dim:'seguridad',   texto:'Me preocupa que me roben el teléfono y puedan pagar con él. Con billetes eso no pasa igual.',                fuente:'Entrevista 1', fecha:'2024-09-10' },
    { id:'F12', pid:'P04', dim:'seguridad',   texto:'Nu me pide huella o Face ID. Eso me hace sentir que nadie más puede usarlo.',                                fuente:'Observación 11', fecha:'2024-09-11' },
    { id:'F13', pid:'P07', dim:'seguridad',   texto:'Una vez me llegó un cargo que no era mío. Tardé tres días en resolverlo. No me pasó con efectivo.',          fuente:'Entrevista 12', fecha:'2024-09-13' },
    { id:'F14', pid:'P09', dim:'seguridad',   texto:'Las notificaciones en tiempo real me permiten detectar si alguien usó mi cuenta.',                           fuente:'Observación 13', fecha:'2024-09-15' },
    { id:'F15', pid:'P11', dim:'seguridad',   texto:'Face ID es rápido y seguro. Es el motivo principal por el que uso Apple Pay.',                               fuente:'Entrevista 14', fecha:'2024-09-17' },
    { id:'F16', pid:'P02', dim:'friccion',    texto:'A veces el QR no lee bien con poca luz. Termino escribiendo el número manualmente y eso tarda más.',         fuente:'Observación 15', fecha:'2024-09-10' },
    { id:'F17', pid:'P03', dim:'friccion',    texto:'El vendedor no sabía cómo generar su QR. Esperé cinco minutos. Con efectivo hubiéramos terminado en diez segundos.', fuente:'Observación 16', fecha:'2024-09-12' },
    { id:'F18', pid:'P06', dim:'friccion',    texto:'Cuando la app pide confirmar dos o tres veces el monto ya me cansé. Demasiados pasos.',                      fuente:'Entrevista 17', fecha:'2024-09-14' },
    { id:'F19', pid:'P08', dim:'friccion',    texto:'SPEI me pide CLABE, banco destino, alias… Son demasiados campos para una transferencia sencilla.',           fuente:'Entrevista 18', fecha:'2024-09-16' },
    { id:'F20', pid:'P10', dim:'friccion',    texto:'La pantalla de confirmación de Clip tarda tres segundos. En hora pico eso se siente una eternidad.',         fuente:'Observación 19', fecha:'2024-09-18' },
    { id:'F21', pid:'P01', dim:'comparacion', texto:'El efectivo nunca se queda sin batería y no depende de internet. Eso lo hace imbatible en emergencias.',     fuente:'Entrevista 1', fecha:'2024-09-10' },
    { id:'F22', pid:'P05', dim:'comparacion', texto:'Con digital llevo registro automático de mis gastos. Con efectivo nunca sé en qué se fue el dinero.',        fuente:'Entrevista 20', fecha:'2024-09-11' },
    { id:'F23', pid:'P07', dim:'comparacion', texto:'Mis papás todavía desconfían del pago digital. En casa siempre tenemos efectivo de respaldo.',               fuente:'Entrevista 21', fecha:'2024-09-13' },
    { id:'F24', pid:'P11', dim:'comparacion', texto:'El efectivo me hace gastar más conscientemente. Lo digital es tan fácil que a veces ni me doy cuenta.',      fuente:'Entrevista 22', fecha:'2024-09-15' },
    { id:'F25', pid:'P12', dim:'comparacion', texto:'Para compras pequeñas prefiero QR. Para el mercado de mi abuela, efectivo. Cada contexto tiene su método.',  fuente:'Observación 23', fecha:'2024-09-17' },
  ],

  flows: {
    qr: {
      nombre:'QR / CoDi', emoji:'📱',
      pasos:[
        { n:'Abrir app',       s:2, fb:true,  sec:false, fr:0.1, desc:'Desbloqueas el teléfono y abres la app de pagos.' },
        { n:'Autenticar',      s:1, fb:true,  sec:true,  fr:0.1, desc:'Face ID o huella — menos de un segundo.' },
        { n:'Escanear QR',     s:3, fb:false, sec:false, fr:0.4, desc:'Apuntas la cámara al código QR del comercio.' },
        { n:'Confirmar monto', s:2, fb:true,  sec:true,  fr:0.2, desc:'La app muestra el monto y pides confirmación.' },
        { n:'Pago listo ✓',    s:1, fb:true,  sec:true,  fr:0.0, desc:'Vibración + pantalla verde. Notificación enviada.' },
      ]
    },
    nfc: {
      nombre:'NFC / Tap', emoji:'📶',
      pasos:[
        { n:'Desbloquear',  s:1, fb:true, sec:true, fr:0.1, desc:'Face ID activa Apple Pay / Google Pay.' },
        { n:'Aproximar',    s:1, fb:true, sec:true, fr:0.1, desc:'El teléfono se acerca al terminal NFC.' },
        { n:'Pago listo ✓', s:1, fb:true, sec:true, fr:0.0, desc:'Vibración instantánea. El pago más rápido.' },
      ]
    },
    spei: {
      nombre:'SPEI', emoji:'🏦',
      pasos:[
        { n:'Abrir app',     s:2, fb:true,  sec:false, fr:0.1, desc:'Abres la app bancaria.' },
        { n:'Autenticar',    s:2, fb:true,  sec:true,  fr:0.2, desc:'PIN o biométrico — algunos bancos piden ambos.' },
        { n:'CLABE',         s:5, fb:false, sec:false, fr:0.7, desc:'18 dígitos + banco destino + concepto.' },
        { n:'Verificar',     s:3, fb:true,  sec:true,  fr:0.3, desc:'Revisa beneficiario y monto antes de enviar.' },
        { n:'Token SMS',     s:4, fb:false, sec:true,  fr:0.5, desc:'Código por SMS que debes ingresar.' },
        { n:'Enviado ✓',     s:2, fb:true,  sec:true,  fr:0.0, desc:'Número de rastreo SPEI confirmado.' },
      ]
    },
    efectivo: {
      nombre:'Efectivo', emoji:'💵',
      pasos:[
        { n:'Abrir cartera',   s:2, fb:false, sec:false, fr:0.1, desc:'Buscas billetes y monedas.' },
        { n:'Contar',          s:4, fb:false, sec:false, fr:0.3, desc:'Conteo manual para tener el monto exacto.' },
        { n:'Entregar',        s:2, fb:false, sec:false, fr:0.1, desc:'Entregas los billetes al comerciante.' },
        { n:'Esperar cambio',  s:5, fb:false, sec:false, fr:0.5, desc:'El comerciante busca cambio — no siempre tiene.' },
        { n:'Recibir cambio',  s:2, fb:false, sec:false, fr:0.2, desc:'Verificas el cambio recibido manualmente.' },
      ]
    }
  },

  frictions: [
    { tag:'QR con poca luz',         desc:'El escáner falla en locales oscuros → escritura manual',                impacto:2, digital:true,  pid:'P02' },
    { tag:'Vendedor sin habilidad',  desc:'El comerciante no sabe generar QR → espera de 5 minutos',              impacto:3, digital:true,  pid:'P03' },
    { tag:'Pasos excesivos',         desc:'3+ confirmaciones para un pago simple → abandono del flujo',           impacto:2, digital:true,  pid:'P06' },
    { tag:'Formulario SPEI',         desc:'CLABE + banco + alias para una transferencia básica',                   impacto:3, digital:true,  pid:'P08' },
    { tag:'Latencia de confirmación',desc:'Pantalla tarda 3s → ansiedad en fila de hora pico',                    impacto:2, digital:true,  pid:'P10' },
    { tag:'Sin señal',               desc:'Sin internet = sin pago digital posible',                               impacto:3, digital:true,  pid:'P06' },
    { tag:'Batería agotada',         desc:'Teléfono sin carga = sin pago digital',                                 impacto:3, digital:true,  pid:'P01' },
    { tag:'Contracargo lento',       desc:'Cargo no reconocido tardó 3 días en resolverse',                       impacto:3, digital:false, pid:'P07' },
    { tag:'Sin cambio exacto',       desc:'El comerciante no tiene cambio → cliente busca monedas',               impacto:2, digital:false, pid:'P09' },
    { tag:'Gasto invisible',         desc:'Sin registro automático → no sabe en qué gastó el dinero',             impacto:2, digital:false, pid:'P11' },
  ],

  recs: [
    { titulo:'Retroalimentación < 1s',    desc:'Confirmación visual + háptica inmediata tras el pago',                        marco:'Allums — feedback del pago móvil',              p:'alta' },
    { titulo:'Logo institucional visible', desc:'Nombre del banco + número de referencia siempre en pantalla de confirmación', marco:'Sharp et al. — confianza e imagen institucional', p:'alta' },
    { titulo:'Máx. 2 acciones',           desc:'Flujo QR frecuente en no más de dos toques',                                  marco:'Sharp et al. — carga cognitiva',               p:'alta' },
    { titulo:'Biometría fluida',          desc:'Face ID / huella como único paso de seguridad visible — sin PINs adicionales', marco:'Allums — reducción de fricción',                p:'alta' },
    { titulo:'Modo sin conexión',         desc:'Indicador claro de red + alternativa offline para pagos de respaldo',         marco:'Sharp et al. — modelo mental del usuario',      p:'media' },
    { titulo:'Push en tiempo real',       desc:'Notificación con monto, comercio y timestamp inmediatamente post-pago',        marco:'Allums — retroalimentación + confianza',        p:'alta' },
    { titulo:'QR adaptativo',            desc:'Escáner con ajuste automático de contraste en entornos oscuros',               marco:'Allums — fricción de interfaz',                 p:'media' },
    { titulo:'Historial accesible',      desc:'Últimos 5 pagos desde la pantalla principal sin navegación extra',             marco:'Sharp et al. — modelo mental, conciencia del gasto', p:'media' },
  ],
};
