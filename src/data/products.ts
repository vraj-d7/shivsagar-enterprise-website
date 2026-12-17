// Product catalogue for /products/. Every product here is one the old shivsagarenterprise.com says
// Shiv Sagar makes (home page industries section, service pages and blog posts). All are made to the
// customer's drawing or sample — there are no standard sizes or prices.

export type Category = {
	id: string;
	name: string;
	blurb: string;
	/**
	 * Show photos (files in src/assets/products/<id>/) instead of product cards,
	 * in one or more groups, each with an optional subheading.
	 */
	galleries?: { title?: string; photos: Photo[] }[];
};
export type Photo = { file: string; alt: string };

/** Every photo in a category, across its groups. */
export const allPhotos = (c: Category) => (c.galleries ?? []).flatMap((g) => g.photos);

export const categories: Category[] = [
	{
		id: 'motor',
		name: 'AC/DC motors & pump valve parts',
		blurb: 'Insulating motor parts, and wear- and corrosion-resistant parts for pumps and valves.',
		// Photos supplied by the client (Dec 2026).
		galleries: [
			{
				title: 'Different types of lamination',
				photos: [
					{ file: 'lamination-01.jpg', alt: 'Flat lamination insulator with radial fingers and a centre hole' },
					{ file: 'lamination-02.jpg', alt: 'Lamination insulator with radial fingers and a raised centre sleeve' },
					{ file: 'lamination-03.jpg', alt: 'Cream lamination insulator with radial fingers and a tall centre sleeve' },
					{ file: 'lamination-04.jpg', alt: 'Flat lamination insulator with evenly spaced radial fingers' },
					{ file: 'lamination-05.jpg', alt: 'Lamination insulator with radial fingers and a raised centre ring' },
					{ file: 'lamination-06.jpg', alt: 'Small lamination insulator with radial fingers and a centre sleeve' },
					{ file: 'lamination-07.jpg', alt: 'Open-centre lamination insulator ring with radial fingers' },
				],
			},
			{
				title: 'Different components used in motors and pumps',
				photos: [
					{ file: 'component-01.jpg', alt: 'Black moulded terminal block with six threaded studs and mounting ears' },
					{ file: 'component-02.jpg', alt: 'Black moulded cover disc with a raised centre collar' },
					{ file: 'component-03.jpg', alt: 'Curved black vent cover with five slots' },
					{ file: 'component-04.jpg', alt: 'Curved black cover plate with two mounting holes' },
					{ file: 'component-05.jpg', alt: 'Clear and black moulded gaskets with three ring openings' },
					{ file: 'component-06.jpg', alt: 'Black knurled bushes with threaded brass inserts' },
					{ file: 'component-07.jpg', alt: 'Black and blue threaded blanking plugs in several sizes' },
					{ file: 'component-08.jpg', alt: 'Thick black moulded ring' },
					{ file: 'component-09.jpg', alt: 'Flat black moulded washer with a centre hole' },
					{ file: 'component-10.jpg', alt: 'Black moulded hook with a mounting slot' },
					{ file: 'component-11.jpg', alt: 'Black moulded lever arm with a ring end' },
				],
			},
		],
	},
	{ id: 'conveyor', name: 'Conveyor parts', blurb: 'Light, quiet, corrosion-resistant parts for material handling.' },
	{ id: 'engineering', name: 'Moulded insert parts', blurb: 'Knobs, clips, covers and custom parts for machines and vehicles.' },
	{
		id: 'dmc',
		name: 'DMC/BMC articles',
		blurb: 'Heat-resistant, electrically insulating parts in dough and bulk moulding compounds.',
		// Photos supplied by the client (Dec 2026).
		galleries: [
			{
				photos: [
					{ file: 'dmc-01.jpg', alt: 'DMC/BMC insulating ring with four raised mounting pads' },
					{ file: 'dmc-02.jpg', alt: 'Square DMC/BMC terminal block with two threaded studs' },
					{ file: 'dmc-03.jpg', alt: 'Split round DMC/BMC flange with mounting slots and holes' },
					{ file: 'dmc-04.jpg', alt: 'Rectangular DMC/BMC terminal plate with four studs' },
					{ file: 'dmc-05.jpg', alt: 'DMC/BMC flange ring with four raised bosses' },
					{ file: 'dmc-06.jpg', alt: 'DMC/BMC ring with four curved mounting pads' },
					{ file: 'dmc-07.jpg', alt: 'DMC/BMC flange ring with two mounting blocks and side slots' },
				],
			},
		],
	},
	{ id: 'bakelite', name: 'Bakelite articles', blurb: 'Rigid, heat-resistant parts that insulate well and keep their shape.' },
];

export type Product = {
	name: string;
	category: Category['id'];
	desc: string;
};

export const products: Product[] = [
	// Conveyor parts
	{ name: 'HDPE idler rollers', category: 'conveyor', desc: 'Lightweight, corrosion-resistant rollers built for smooth rotation.' },
	{ name: 'Nylon idler rollers', category: 'conveyor', desc: 'Tough, wear-resistant rollers for heavier conveyor duty.' },
	{ name: 'Conveyor guides', category: 'conveyor', desc: 'Low-friction guides that keep products on line, including bottling and packaging lines.' },
	{ name: 'Wear strips', category: 'conveyor', desc: 'Low-friction, low-noise strips that protect conveyor frames and chains.' },

	// Moulded insert parts
	{ name: 'Plastic knobs', category: 'engineering', desc: 'Precision knobs with a good finish for machines and equipment.' },
	{ name: 'Clips', category: 'engineering', desc: 'Durable plastic clips that hold their grip under demanding conditions.' },
	{ name: 'Housing covers', category: 'engineering', desc: 'Functional covers and housings moulded to your design.' },
	{ name: 'Insert-moulded parts', category: 'engineering', desc: 'Plastic moulded around metal inserts for one strong, integrated part.' },


	// Bakelite articles. CONFIRM: same parts as the Bakelite section on the Industries page; not on the old site.
	{ name: 'Bakelite switch & socket parts', category: 'bakelite', desc: 'Insulating bodies and covers for electrical switches and sockets.' },
	{ name: 'Bakelite terminal blocks', category: 'bakelite', desc: 'Heat-resistant terminal blocks that keep electrical connections insulated.' },
	{ name: 'Bakelite handles & knobs', category: 'bakelite', desc: 'Rigid handles and knobs that resist heat, for appliances and machines.' },
	{ name: 'Bakelite insulators', category: 'bakelite', desc: 'Moulded insulating parts for electrical and engineering equipment.' },
];
