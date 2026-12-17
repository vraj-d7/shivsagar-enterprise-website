// Product catalogue for /products/. Every product here is one the old shivsagarenterprise.com says
// Shiv Sagar makes (home page industries section, service pages and blog posts). All are made to the
// customer's drawing or sample — there are no standard sizes or prices.

export type Category = {
	id: string;
	name: string;
	blurb: string;
	/** Show photos (files in src/assets/products/<id>/) instead of product cards. */
	gallery?: { file: string; alt: string }[];
};

export const categories: Category[] = [
	{ id: 'motor', name: 'AC/DC motors & pump valve parts', blurb: 'Insulating motor parts, and wear- and corrosion-resistant parts for pumps and valves.' },
	{ id: 'conveyor', name: 'Conveyor parts', blurb: 'Light, quiet, corrosion-resistant parts for material handling.' },
	{ id: 'engineering', name: 'Moulded insert parts', blurb: 'Knobs, clips, covers and custom parts for machines and vehicles.' },
	{
		id: 'dmc',
		name: 'DMC/BMC articles',
		blurb: 'Heat-resistant, electrically insulating parts in dough and bulk moulding compounds.',
		// Photos supplied by the client (Dec 2026).
		gallery: [
			{ file: 'dmc-01.jpg', alt: 'DMC/BMC insulating ring with four raised mounting pads' },
			{ file: 'dmc-02.jpg', alt: 'Square DMC/BMC terminal block with two threaded studs' },
			{ file: 'dmc-03.jpg', alt: 'Split round DMC/BMC flange with mounting slots and holes' },
			{ file: 'dmc-04.jpg', alt: 'Rectangular DMC/BMC terminal plate with four studs' },
			{ file: 'dmc-05.jpg', alt: 'DMC/BMC flange ring with four raised bosses' },
			{ file: 'dmc-06.jpg', alt: 'DMC/BMC ring with four curved mounting pads' },
			{ file: 'dmc-07.jpg', alt: 'DMC/BMC flange ring with two mounting blocks and side slots' },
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
	// AC/DC motors & pump valve parts
	{ name: 'Motor cooling fan blades', category: 'motor', desc: 'Lightweight, balanced fan blades that keep motors running cooler and quieter.' },
	{ name: 'Terminal housings & covers', category: 'motor', desc: 'Housings and terminal covers that protect motor connections, made to a precise fit.' },
	{ name: 'Pump impellers', category: 'motor', desc: 'Injection-moulded impellers with good balance and durability for efficient pumping.' },
	{ name: 'Internal & end caps', category: 'motor', desc: 'Caps that close and protect motor assemblies, moulded to tight tolerances.' },
	{ name: 'Mounting brackets', category: 'motor', desc: 'Rigid plastic brackets for mounting motor parts, lighter than metal equivalents.' },
	{ name: 'Insulators & insulation parts', category: 'motor', desc: 'Heat-stable, electrically insulating components for safe motor operation.' },
	{ name: 'Pump casings', category: 'motor', desc: 'Custom-moulded casings that resist corrosion and fit precisely.' },
	{ name: 'Valve parts', category: 'motor', desc: 'Precision valve components that resist corrosion in fluid systems.' },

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
