import type { Lang } from "@/lib/i18n";

// Diez correos ficticios de una distribuidora de alimentación para hostelería
// y lo que haría con cada uno el clasificador de correo (radar del 21-dic-2026,
// idea de vender el clasificador con una prueba que no pide acceso al buzón).
//
// Todo es inventado: empresas, personas, importes y números de documento.
// El clasificador de la oferta lee el correo, decide a qué bandeja va, saca los
// datos y avisa cuando no sabe. Lo que NO hace sin ampliación es cotejar una
// factura contra el pedido y el albarán del ERP: por eso, cuando un correo
// necesita ese cotejo, el destino dice «para cotejar», no «cuadra» o «no cuadra».

export type DestinoId =
  | "facturas"
  | "pedidos"
  | "cobros"
  | "logistica"
  | "compras"
  | "comercial"
  | "persona"
  | "descartar";

export const DESTINOS: Record<DestinoId, Record<Lang, string>> = {
  facturas: { es: "Administración · facturas de proveedor", en: "Accounts · supplier invoices" },
  pedidos: { es: "Pedidos de clientes", en: "Customer orders" },
  cobros: { es: "Cobros a clientes", en: "Customer collections" },
  logistica: { es: "Logística y rutas", en: "Logistics and routes" },
  compras: { es: "Compras", en: "Purchasing" },
  comercial: { es: "Comercial · oportunidad en el CRM", en: "Sales · CRM opportunity" },
  persona: { es: "Revisión de una persona", en: "Human review" },
  descartar: { es: "Descartar", en: "Discard" },
};

type CorreoCopy = {
  from: string;
  subject: string;
  body: string;
  /** Qué hace el clasificador y por qué, en una o dos frases. */
  action: string;
  /** Datos que saca del correo. */
  data: string[];
};

export type Correo = {
  id: string;
  /** Bandeja principal. */
  destino: DestinoId;
  /** Segunda bandeja, si el correo trae dos cosas. */
  tambien?: DestinoId;
  /** Lo revisa una persona antes de que cambie nada. */
  revision: boolean;
  es: CorreoCopy;
  en: CorreoCopy;
};

export const CORREOS: Correo[] = [
  {
    id: "factura-dos-albaranes",
    destino: "facturas",
    revision: true,
    es: {
      from: "Lácteos del Páramo <administracion@…>",
      subject: "Factura FV-2026-0412",
      body: "Buenos días. Os adjuntamos la factura FV-2026-0412 por 1.842,60 €. Os facturamos las 44 cajas del pedido 3318: en el albarán 7731 figuran 40 porque las otras 4 salieron en un segundo porte, con el albarán 7745.",
      action:
        "Va a facturas de proveedor, pero marcada para que la revise una persona: la factura junta dos albaranes y el importe no se puede dar por bueno mirando solo el primero.",
      data: ["Factura FV-2026-0412", "1.842,60 €", "Pedido 3318", "Albaranes 7731 y 7745", "44 cajas (40 + 4)"],
    },
    en: {
      from: "Lácteos del Páramo <accounts@…>",
      subject: "Invoice FV-2026-0412",
      body: "Good morning. Please find attached invoice FV-2026-0412 for €1,842.60. We are invoicing the 44 cases on order 3318: delivery note 7731 shows 40 because the other 4 went out on a second run, with delivery note 7745.",
      action:
        "It goes to supplier invoices, flagged for a person to review: the invoice combines two delivery notes and the amount cannot be accepted by checking only the first one.",
      data: ["Invoice FV-2026-0412", "€1,842.60", "Order 3318", "Delivery notes 7731 and 7745", "44 cases (40 + 4)"],
    },
  },
  {
    id: "pedido-nuevo",
    destino: "pedidos",
    revision: false,
    es: {
      from: "Bar La Muralla <labmuralla@…>",
      subject: "Pedido para el jueves",
      body: "Hola, para el jueves necesitamos 6 cajas de aceite de girasol de 5 litros, 10 paquetes de servilletas y 2 cajas de café en grano. Lo de siempre, a la misma dirección. Gracias.",
      action:
        "Pedido de un cliente que ya existe. Lo deja como pedido pendiente de confirmar, con los artículos y la fecha, y la dirección de su ficha.",
      data: ["Cliente: Bar La Muralla", "Entrega: jueves", "6 cajas de aceite de girasol 5 l", "10 paquetes de servilletas", "2 cajas de café en grano"],
    },
    en: {
      from: "Bar La Muralla <labmuralla@…>",
      subject: "Order for Thursday",
      body: "Hi, for Thursday we need 6 cases of 5-litre sunflower oil, 10 packs of napkins and 2 cases of coffee beans. The usual, same address. Thanks.",
      action:
        "An order from an existing customer. It is logged as an order pending confirmation, with the items, the date and the address from the customer record.",
      data: ["Customer: Bar La Muralla", "Delivery: Thursday", "6 cases of 5 l sunflower oil", "10 packs of napkins", "2 cases of coffee beans"],
    },
  },
  {
    id: "reclamacion-cobro",
    destino: "cobros",
    revision: true,
    es: {
      from: "Restaurante El Rastro <gerencia@…>",
      subject: "Recibo de noviembre cobrado dos veces",
      body: "Buenas. En el banco nos aparecen dos cargos de 615,20 € del recibo de noviembre, el día 5 y el día 9. Por favor, revisadlo y devolvednos uno.",
      action:
        "Reclamación de dinero de un cliente: va a cobros y siempre la contesta una persona. El clasificador no responde ni promete nada.",
      data: ["Cliente: Restaurante El Rastro", "Importe: 615,20 €", "Recibo de noviembre", "Cargos del 5 y del 9"],
    },
    en: {
      from: "Restaurante El Rastro <management@…>",
      subject: "November direct debit charged twice",
      body: "Hello. Our bank shows two charges of €615.20 for the November direct debit, on the 5th and the 9th. Please look into it and refund one.",
      action:
        "A customer complaint about money: it goes to collections and is always answered by a person. The classifier does not reply or promise anything.",
      data: ["Customer: Restaurante El Rastro", "Amount: €615.20", "November direct debit", "Charges on the 5th and 9th"],
    },
  },
  {
    id: "cambio-direccion",
    destino: "logistica",
    revision: true,
    es: {
      from: "Cafetería Santa Teresa <cafeteria@…>",
      subject: "Nos mudamos",
      body: "Os escribo para avisar de que desde el 8 de enero estaremos en la calle Reyes Católicos, 14. Los pedidos de antes de esa fecha, a la dirección de siempre.",
      action:
        "Va a logística con la dirección nueva y la fecha. El cambio en la ficha del cliente lo confirma una persona antes de que afecte a las rutas.",
      data: ["Cliente: Cafetería Santa Teresa", "Dirección nueva: c/ Reyes Católicos, 14", "Desde el 8 de enero"],
    },
    en: {
      from: "Cafetería Santa Teresa <cafe@…>",
      subject: "We are moving",
      body: "Just to let you know that from 8 January we will be at Calle Reyes Católicos 14. Orders before that date, to the usual address.",
      action:
        "It goes to logistics with the new address and the date. A person confirms the change on the customer record before it affects the routes.",
      data: ["Customer: Cafetería Santa Teresa", "New address: Calle Reyes Católicos 14", "From 8 January"],
    },
  },
  {
    id: "factura-duplicada",
    destino: "facturas",
    revision: false,
    es: {
      from: "Envases Tormes <facturacion@…>",
      subject: "Reenvío factura FT-0398",
      body: "Os reenviamos la factura FT-0398 por si no os llegó. Un saludo.",
      action:
        "La factura FT-0398 de este proveedor ya entró el 3 de diciembre. La marca como copia y no la registra otra vez.",
      data: ["Factura FT-0398", "Ya recibida el 3 de diciembre", "Proveedor: Envases Tormes"],
    },
    en: {
      from: "Envases Tormes <billing@…>",
      subject: "Resending invoice FT-0398",
      body: "We are resending invoice FT-0398 in case it did not reach you. Best regards.",
      action:
        "Invoice FT-0398 from this supplier already came in on 3 December. It is marked as a copy and not logged again.",
      data: ["Invoice FT-0398", "Already received on 3 December", "Supplier: Envases Tormes"],
    },
  },
  {
    id: "albaran-y-tarifas",
    destino: "compras",
    tambien: "facturas",
    revision: false,
    es: {
      from: "Conservas Gredos <pedidos@…>",
      subject: "Albarán 2290 y tarifas 2027",
      body: "Adjuntamos el albarán 2290 de la entrega de ayer. Aprovechamos para mandaros las tarifas de 2027, que entran en vigor el 1 de febrero.",
      action:
        "Dos cosas en un correo. El albarán va con los documentos de administración, para cuando llegue su factura; las tarifas nuevas van a compras, con la fecha en que empiezan.",
      data: ["Albarán 2290", "Tarifas 2027", "En vigor el 1 de febrero"],
    },
    en: {
      from: "Conservas Gredos <orders@…>",
      subject: "Delivery note 2290 and 2027 prices",
      body: "Attached is delivery note 2290 for yesterday's delivery. We are also sending our 2027 price list, effective 1 February.",
      action:
        "Two things in one email. The delivery note goes with the accounts documents, ready for when its invoice arrives; the new price list goes to purchasing, with its start date.",
      data: ["Delivery note 2290", "2027 price list", "Effective 1 February"],
    },
  },
  {
    id: "presupuesto-hotel",
    destino: "comercial",
    revision: false,
    es: {
      from: "Hotel Puerta del Alcázar <direccion@…>",
      subject: "Presupuesto de suministro",
      body: "Abrimos en marzo con 40 habitaciones y cafetería. Nos gustaría recibir presupuesto para el suministro semanal de desayunos y de la cafetería.",
      action:
        "Contacto nuevo que pide presupuesto: crea la oportunidad en el CRM con lo que necesita y la fecha de apertura, sin duplicar si ya estaba.",
      data: ["Empresa: Hotel Puerta del Alcázar", "Apertura: marzo", "40 habitaciones y cafetería", "Suministro semanal"],
    },
    en: {
      from: "Hotel Puerta del Alcázar <management@…>",
      subject: "Supply quote",
      body: "We open in March with 40 rooms and a café. We would like a quote for the weekly supply of breakfasts and the café.",
      action:
        "A new contact asking for a quote: it creates the opportunity in the CRM with what they need and the opening date, without duplicating it if it already exists.",
      data: ["Company: Hotel Puerta del Alcázar", "Opening: March", "40 rooms and café", "Weekly supply"],
    },
  },
  {
    id: "retraso-transporte",
    destino: "logistica",
    revision: false,
    es: {
      from: "Transportes Adaja <trafico@…>",
      subject: "Retraso expedición 55102",
      body: "Por el temporal, la expedición 55102 llegará mañana a primera hora en lugar de esta tarde.",
      action: "Va a logística con el número de expedición y la hora nueva, para avisar a los clientes que esperaban esa entrega.",
      data: ["Expedición 55102", "Llega mañana a primera hora", "Motivo: temporal"],
    },
    en: {
      from: "Transportes Adaja <dispatch@…>",
      subject: "Delay on shipment 55102",
      body: "Because of the storm, shipment 55102 will arrive first thing tomorrow instead of this afternoon.",
      action: "It goes to logistics with the shipment number and the new time, so the customers expecting that delivery can be told.",
      data: ["Shipment 55102", "Arrives first thing tomorrow", "Reason: storm"],
    },
  },
  {
    id: "oferta-comercial",
    destino: "descartar",
    revision: false,
    es: {
      from: "Agencia de captación <hola@…>",
      subject: "¿Más clientes en 2027?",
      body: "Ayudamos a distribuidoras como la vuestra a conseguir más clientes con campañas en redes. ¿Os cuento cómo en una llamada de 15 minutos?",
      action: "Venta en frío sin relación con ningún cliente ni proveedor. No crea nada y no molesta a nadie.",
      data: ["Remitente sin relación previa"],
    },
    en: {
      from: "Lead generation agency <hello@…>",
      subject: "More customers in 2027?",
      body: "We help distributors like you win more customers with social media campaigns. Can I tell you how in a 15-minute call?",
      action: "A cold sales pitch with no link to any customer or supplier. It creates nothing and bothers nobody.",
      data: ["Sender with no prior relationship"],
    },
  },
  {
    id: "ambiguo",
    destino: "persona",
    revision: true,
    es: {
      from: "Luis <luis.g@…>",
      subject: "Lo del otro día",
      body: "Llamadme cuando podáis por lo del otro día, que no me cuadra.",
      action:
        "No dice quién es, de qué empresa ni de qué habla. El clasificador no adivina: lo pasa a una persona y avisa de que no ha sabido clasificarlo.",
      data: ["Remitente sin ficha", "Sin documento ni pedido citado"],
    },
    en: {
      from: "Luis <luis.g@…>",
      subject: "About the other day",
      body: "Call me when you can about the other day, it doesn't add up for me.",
      action:
        "It does not say who he is, which company or what it is about. The classifier does not guess: it passes it to a person and flags that it could not classify it.",
      data: ["Sender with no record", "No document or order mentioned"],
    },
  },
];
