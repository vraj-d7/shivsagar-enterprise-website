// Product catalogue for /products/. Every product here is one the old shivsagarenterprise.com says
// Shiv Sagar makes (home page industries section, service pages and blog posts). All are made to the
// customer's drawing or sample — there are no standard sizes or prices.

export type Category = { id: string; name: string; blurb: string };

export const categories: Category[] = [
	{ id: 'motor', name: 'Motor components', blurb: 'Plastic parts that keep AC/DC motors cool, insulated and protected.' },
	{ id: 'pump', name: 'Pump & valve parts', blurb: 'Wear- and corrosion-resistant parts for pumps, valves and fluid handling.' },
	{ id: 'conveyor', name: 'Conveyor parts', blurb: 'Light, quiet, corrosion-resistant parts for material handling.' },
	{ id: 'engineering', name: 'Engineering & automotive', blurb: 'Knobs, clips, covers and custom parts for machines and vehicles.' },
	{ id: 'dmc', name: 'DMC/BMC articles', blurb: 'Heat-resistant, electrically insulating parts in dough and bulk moulding compounds.' },
	{ id: 'bakelite', name: 'Bakelite articles', blurb: 'Rigid, heat-resistant parts that insulate well and keep their shape.' },
];

export type Product = {
	name: string;
	category: Category['id'];
	desc: string;
};

export const products: Product[] = [
	// Motor components
	{ name: 'Motor cooling fan blades', category: 'motor', desc: 'Lightweight, balanced fan blades that keep motors running cooler and quieter.' },
	{ name: 'Terminal housings & covers', category: 'motor', desc: 'Housings and terminal covers that protect motor connections, made to a precise fit.' },
	{ name: 'Internal & end caps', category: 'motor', desc: 'Caps that close and protect motor assemblies, moulded to tight tolerances.' },
	{ name: 'Mounting brackets', category: 'motor', desc: 'Rigid plastic brackets for mounting motor parts, lighter than metal equivalents.' },
	{ name: 'Insulators & insulation parts', category: 'motor', desc: 'Heat-stable, electrically insulating components for safe motor operation.' },

	// Pump & valve parts
	{ name: 'Pump impellers', category: 'pump', desc: 'Injection-moulded impellers with good balance and durability for efficient pumping.' },
	{ name: 'Pump casings', category: 'pump', desc: 'Custom-moulded casings that resist corrosion and fit precisely.' },
	{ name: 'Valve parts', category: 'pump', desc: 'Precision valve components that resist corrosion in fluid systems.' },

	// Conveyor parts
	{ name: 'HDPE idler rollers', category: 'conveyor', desc: 'Lightweight, corrosion-resistant rollers built for smooth rotation.' },
	{ name: 'Nylon idler rollers', category: 'conveyor', desc: 'Tough, wear-resistant rollers for heavier conveyor duty.' },
	{ name: 'Conveyor guides', category: 'conveyor', desc: 'Low-friction guides that keep products on line, including bottling and packaging lines.' },
	{ name: 'Wear strips', category: 'conveyor', desc: 'Low-friction, low-noise strips that protect conveyor frames and chains.' },

	// Engineering & automotive
	{ name: 'Plastic knobs', category: 'engineering', desc: 'Precision knobs with a good finish for machines and equipment.' },
	{ name: 'Clips', category: 'engineering', desc: 'Durable plastic clips that hold their grip under demanding conditions.' },
	{ name: 'Housing covers', category: 'engineering', desc: 'Functional covers and housings moulded to your design.' },
	{ name: 'Insert-moulded parts', category: 'engineering', desc: 'Plastic moulded around metal inserts for one strong, integrated part.' },

	// DMC/BMC articles. CONFIRM: added on request; not on the old site, so check this list with the owner.
	{ name: 'Switchgear components', category: 'dmc', desc: 'DMC/BMC parts for switches and breakers that insulate and hold their shape under heat.' },
	{ name: 'Terminal blocks & boards', category: 'dmc', desc: 'Rigid DMC/BMC terminal blocks and boards that keep connections insulated and in place.' },
	{ name: 'Busbar supports & insulators', category: 'dmc', desc: 'Strong, insulating DMC/BMC supports for busbars in panels and distribution boards.' },
	{ name: 'Electrical enclosures & covers', category: 'dmc', desc: 'Durable DMC/BMC housings and covers that protect electrical equipment.' },

	// Bakelite articles. CONFIRM: same parts as the Bakelite section on the Industries page; not on the old site.
	{ name: 'Bakelite switch & socket parts', category: 'bakelite', desc: 'Insulating bodies and covers for electrical switches and sockets.' },
	{ name: 'Bakelite terminal blocks', category: 'bakelite', desc: 'Heat-resistant terminal blocks that keep electrical connections insulated.' },
	{ name: 'Bakelite handles & knobs', category: 'bakelite', desc: 'Rigid handles and knobs that resist heat, for appliances and machines.' },
	{ name: 'Bakelite insulators', category: 'bakelite', desc: 'Moulded insulating parts for electrical and engineering equipment.' },
];
