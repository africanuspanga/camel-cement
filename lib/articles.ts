export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  seoTitle: string;
  seoDescription: string;
  readingMinutes: number;
  publishedAt: string;
  author: string;
  contentMd: string;
  image?: string;
  /** Extra photos shown under the article text (event stories). */
  gallery?: { src: string; alt: string }[];
  finalCta: { label: string; href: string };
}

const customerAppreciationContent = `# Camel Cement Customer Appreciation Cocktail

Behind every project built with Camel Cement is a customer who chose to build with us. Yesterday, we had the opportunity to thank some of those customers in person.

At our Camel Cement Customer Appreciation Cocktail, we came together with customers and partners and presented awards in recognition of their contribution to our growth.

We also unveiled our new cement bags and introduced seven brands to the Camel Cement family SUPAIMARA, IMARAPLUS, POWERCEM, POWERCRETE, DURAMAX, DURASTONE and NGAMIA.

To everyone who joined us and to every customer who continues to choose Camel Cement, asanteni sana. From the dealers who bring our cement closer to builders across Tanzania to the teams who use it on site, we’re grateful for the trust you place in us, bag after bag, project after project.

We look forward to what we’ll build together next.

Camel Cement We Build Stronger.`;

const awardArticleContent = `# Awards Are Not Won by Chance

Awards are not won by chance. They are earned through consistency, quality, and trust.

Winning African Company of the Year Awards 2026 is a reflection of what Camel Cement stands for every single day.

From our trusted 32.5 to high performance 42.5 cement, every product we deliver carries our promise of strength, durability, and reliability.

This recognition belongs to every builder, contractor, partner, and customer who trusts Camel Cement to be part of their foundation.

Because behind this award is one thing: a product built to perform.

Camel Cement, Building Africa, We Build Stronger.`;

const article1Content = `# How to Choose the Right Cement for Your Construction Project

Choosing cement can look simple until you stand in front of several bags carrying different numbers and letters. One product may be marked 32.5, another 42.5. Some include the letter N, while others include R. Each bag may look suitable for construction, but the best choice depends on what you are building, the performance required and the specification for the work.

The goal is not to choose the product with the biggest number. The goal is to choose a cement that fits the application, construction method and project requirements.

## Start with the work you are doing

The first question should always be practical: what is the cement being used for?

Common activities include:

- Structural concrete for columns, beams and slabs
- Foundations
- Block and brick production
- Masonry and mortar
- Plastering
- Floor screed
- Paving
- Precast concrete
- Ready-mix concrete
- Road construction and stabilisation
- Repairs

A cement suitable for plastering may not be the first choice for a demanding structural concrete application. A product selected for rapid early strength may be unnecessary for ordinary masonry work. Understanding the activity immediately reduces the number of suitable options.

## Understand strength classes

Cement grades such as 32.5 and 42.5 refer to strength classes measured under standard testing conditions. They help construction professionals understand the expected performance category of the cement.

Grade 42.5 products are generally selected for higher-strength and more demanding concrete work. They are commonly considered for structural concrete, precast production, ready-mix concrete and infrastructure applications.

Grade 32.5 products are commonly used for general building activities such as masonry, plastering, mortar, paving, stabilisation and other suitable construction work.

The number alone does not tell the full story. The project design, concrete mix, aggregates, water, workmanship, compaction and curing all affect the final result.

## Understand N and R

The letters N and R describe early strength development.

N means normal early strength development. These products develop strength at the normal rate defined for their class.

R means rapid early strength development. These products are intended to develop early strength more quickly.

Rapid early strength can be useful when construction schedules are tight, when precast elements need efficient production cycles or when early loading requirements have been properly considered. It should not be selected simply because it sounds stronger. The application and project specification should lead the decision.

## Match the cement to the application

### Foundations

Foundation requirements vary widely. A small residential foundation and a major commercial foundation are not the same. Consider the approved structural design, soil conditions, concrete class and engineer's specification. Camel Cement Grade 32.5R may suit many general foundation applications, while higher-strength designs may call for a 42.5 grade.

### Columns, beams and slabs

These are structural elements. Product selection should follow the approved engineering design. Camel Cement Grade 42.5N offers dependable long-term structural strength, while Grade 42.5R supports applications that require strong early strength development.

### Block and brick production

Block makers need consistent materials, controlled batching and reliable curing. Grade 42.5R can support high-output block and precast production where early strength matters. Grade 32.5R can be suitable for a wide range of general block, brick and paving activities depending on the product design and process.

### Masonry and plastering

Workability is important in masonry and plastering. Camel Cement Grade 32.5R is positioned as an all-purpose product for plastering, mortar and brickwork. Grade 32.5N is also designed for good workability across masonry and general site applications.

### Roads and stabilisation

Road work includes different layers and construction methods. Grade 32.5N is intended for road stabilisation and related site applications. More demanding concrete road and bridge elements may require a 42.5 product based on the engineering specification.

### Ready-mix and precast concrete

Ready-mix and precast producers require repeatable performance, controlled mix designs and efficient production. Camel Cement Grade 42.5R supports rapid strength applications, while Grade 42.5N provides strong long-term structural performance.

## Consider the construction schedule

Time matters, but it must be considered correctly. A project may require formwork to be removed according to an approved programme, precast units to move through production efficiently or concrete to achieve specified early performance.

In such cases, an R product may be appropriate. For work where standard strength development is suitable, an N product may provide the right balance of performance and handling.

Never shorten curing simply because rapid-strength cement is used. Concrete still needs proper protection, moisture management and curing.

## Read the project specification

The project specification should take priority over informal advice. Engineers and project consultants may specify:

- Cement class
- Concrete strength class
- Mix design
- Water-cement ratio
- Aggregate requirements
- Admixtures
- Testing procedures
- Curing period
- Exposure conditions

Changing the cement without professional approval may affect compliance and performance.

## Check storage and condition

Even the right cement can perform poorly if it has absorbed moisture or has been stored badly.

Before use:

- Confirm that bags are dry
- Check that packaging is intact
- Avoid bags with hardened lumps
- Store cement above the floor
- Keep bags away from external walls
- Protect stock from rain and ground moisture
- Use older stock first

## Use a simple selection process

Ask these six questions:

1. What am I building?
2. Which activity will use the cement?
3. Is the work structural?
4. Is rapid early strength required?
5. Has an engineer specified a grade?
6. What site and exposure conditions apply?

These questions make product selection more disciplined and reduce guesswork.

## Choose with confidence

Camel Cement offers four grades for different construction needs:

- Grade 42.5R for rapid strength and demanding applications
- Grade 42.5N for dependable structural strength
- Grade 32.5R for broad all-purpose construction
- Grade 32.5N for masonry, paving, stabilisation and general site work

Use the Camel Cement product finder to compare the range, then confirm structural requirements with the project professional. The right cement, correct mix, good workmanship and proper curing work together to create stronger construction.`;

const article2Content = `# 42.5 and 32.5 Cement Grades Explained

Cement bags contain more information than the brand name. Numbers such as 32.5 and 42.5, together with letters such as N and R, help identify the performance class of the cement. Understanding these markings makes it easier to compare products and discuss project requirements with engineers, contractors and suppliers.

The markings do not replace a project specification, but they provide a useful starting point.

## What the numbers mean

The numbers 32.5 and 42.5 identify cement strength classes measured through standard laboratory testing. They are not the weight of the bag and they do not describe the strength of every concrete mix made with the cement.

Concrete strength depends on many factors, including:

- Cement type and quantity
- Water-cement ratio
- Aggregate quality and grading
- Mix proportions
- Admixtures
- Batching accuracy
- Mixing
- Placement
- Compaction
- Curing
- Site conditions

The cement grade tells you the performance class of the cement under defined tests. The final concrete still depends on how all materials and processes work together.

## Understanding Grade 32.5

Grade 32.5 cement is commonly associated with general building, masonry and suitable non-specialised construction activities. It can provide good workability and practical performance for everyday construction when used correctly.

Typical applications may include:

- Masonry mortar
- Plastering
- Brick and block laying
- Paving
- Floor screed
- General foundations
- Site concrete
- Road stabilisation
- Repairs

Camel Cement offers two products in this class.

### Camel Cement 32.5R

Grade 32.5R is positioned as an all-purpose cement. It offers consistent, durable and economical performance for foundations, columns, walls, paving slabs, plastering, bricks and mortar.

The R means it develops early strength more rapidly than a normal early strength product in the same class.

### Camel Cement 32.5N

Grade 32.5N is designed for good workability, controlled heat development and durable performance in applications such as road stabilisation, site concrete, paving, masonry and floor repairs.

The N means normal early strength development.

## Understanding Grade 42.5

Grade 42.5 cement is commonly selected for structural and higher-performance concrete applications. It is often used where higher strength, dense concrete, precast production or demanding construction schedules are involved.

Typical applications may include:

- Structural columns
- Beams and slabs
- Ready-mix concrete
- Precast products
- High-strength blocks
- Roads and bridges
- Commercial structures
- Infrastructure

Camel Cement offers two products in this class.

### Camel Cement 42.5R

Grade 42.5R is a rapid-strength cement. It is designed for high early strength and demanding applications such as block making, ready-mix concrete, roads, bridges, roof slabs and columns.

The rapid early strength characteristic can support efficient construction cycles when the design and site process are properly controlled.

### Camel Cement 42.5N

Grade 42.5N offers strong long-term strength development and versatile performance for structural concrete, pillars, slabs, walls, precast products, bricks and paving.

It is suitable when high structural performance is required without a specific rapid-hardening requirement.

## What N means

N means normal early strength development.

A normal early strength cement develops early strength at the rate defined for its class. It is not a low-quality product. It simply has a different early-strength profile from an R product.

N products can be appropriate when:

- The construction schedule allows normal strength development
- Workability and handling are important
- The approved specification calls for an N product
- Rapid formwork cycling is not required
- The application is masonry, stabilisation or standard structural work, depending on grade

## What R means

R means rapid early strength development.

An R product develops early strength more quickly. This can be useful when:

- Precast elements need efficient production cycles
- Blocks need early handling strength
- Construction sequencing depends on early performance
- A project specification requires rapid early strength
- Concrete work is planned around approved early-age performance targets

Rapid early strength does not remove the need for correct curing. It also does not give permission to load a structure before professional approval.

## Is 42.5 always better than 32.5?

No. A higher number is not automatically better for every activity.

A plastering team may value workability and handling more than high structural strength. A road stabilisation activity may call for a product designed for that application. A structural concrete element may require a 42.5 grade based on the engineer's design.

The best product is the one that meets the application and specification.

## Can different grades be mixed?

Do not casually mix different cement grades or brands in the same batch. Differences in composition, strength development and handling can make results less predictable. Follow the approved mix design and use consistent materials.

## Why curing still matters

Cement reacts with water through hydration. Concrete needs suitable moisture and temperature conditions to continue developing strength.

Poor curing can lead to:

- Surface cracking
- Dusting
- Reduced durability
- Lower strength
- Increased permeability
- Poor surface quality

The cement grade cannot compensate for excessive water, weak aggregates, poor compaction or inadequate curing.

## A practical comparison

Use Grade 32.5 when the approved application calls for general construction, masonry, plastering, paving, stabilisation or other suitable work.

Use Grade 42.5 when the project requires higher structural performance, ready-mix production, precast work, demanding concrete or infrastructure applications.

Choose N for normal early strength development.

Choose R when rapid early strength is required and approved for the work.

## Final selection checklist

Before purchasing, confirm:

1. The construction activity
2. The structural specification
3. The required early strength
4. The correct product grade
5. The quantity required
6. The condition of the bags
7. The storage plan
8. The curing plan

Camel Cement's product range provides clear options across all four combinations: 32.5N, 32.5R, 42.5N and 42.5R. Use the product comparison tool or speak with the technical team when you need help matching the grade to the work.`;

const article3Content = `# How to Estimate Cement for a Concrete Slab

A concrete slab can require a significant amount of material. Estimating carefully helps with budgeting, ordering, transport, storage and work planning. A weak estimate may leave the team short of cement during a pour or create unnecessary excess stock on site.

A reliable estimate begins with accurate dimensions and an approved concrete mix design.

## Gather the basic information

Before calculating, collect:

- Slab length
- Slab width
- Slab thickness
- Unit of measurement
- Concrete mix design
- Cement bag size
- Wastage allowance
- Number of separate slab areas
- Openings or areas that should be excluded

For structural slabs, use the dimensions and thickness shown on the approved drawings. Do not guess slab thickness.

## Use consistent units

All dimensions must be converted to the same unit before calculating volume. Metres are commonly used.

For example:

- Length: 6 metres
- Width: 4 metres
- Thickness: 150 millimetres

Convert 150 millimetres to metres:

150 millimetres equals 0.15 metres.

The slab volume is then based on 6 metres by 4 metres by 0.15 metres.

## Calculate the wet concrete volume

The basic volume calculation is:

**Length × Width × Thickness**

Using the example:

6 × 4 × 0.15 = 3.6 cubic metres

This is the wet volume of concrete required before considering wastage and the material factors used in the approved mix calculation.

## Confirm the mix design

The number of cement bags cannot be determined from slab volume alone. It depends on the concrete mix design.

A mix design determines the proportions of cement, fine aggregate, coarse aggregate, water and any approved admixtures. Structural concrete should follow the engineer's specification and an approved mix design.

Do not choose an arbitrary site ratio for structural work. Different concrete strength classes and exposure conditions require different material quantities.

## Understand dry material volume

The combined dry materials used to produce concrete occupy more volume before mixing than the finished compacted concrete. This is due to voids between particles, compaction and changes during mixing.

Material estimation methods therefore apply an approved dry-volume factor. The exact factor used by the Camel Cement calculator must be controlled by technical staff in the administration dashboard and linked to the selected calculation method.

This is one reason a simple online formula can produce a misleading answer when it does not explain its assumptions.

## Include wastage

Construction involves handling loss, spillage, uneven surfaces and other small differences. An estimate should include a reasonable wastage allowance approved for the project.

The required allowance depends on:

- Site organisation
- Transport method
- Batching method
- Formwork quality
- Measurement accuracy
- Worker experience
- Distance between mixing and placement

The Camel Cement calculator should allow the user to select or enter a wastage percentage while clearly showing the value in the result.

## Consider the whole slab, not just the top area

Some slabs include:

- Thickened edges
- Drop panels
- Beams
- Steps
- Ramps
- Upstands
- Depressions
- Service openings

These features change the concrete volume. Calculate them separately and add or subtract them as required.

For complex structural slabs, use a quantity surveyor's take-off or an approved bill of quantities rather than relying on one rectangle.

## Select the cement grade correctly

Cement quantity and cement grade are different questions.

The quantity tells you how many bags are estimated. The grade tells you which product is suitable for the design and construction requirements.

Camel Cement Grade 42.5N provides strong long-term structural performance. Grade 42.5R supports rapid early strength applications. Product choice should follow the approved slab design and project specification.

## Plan the pour

A slab should be planned as a complete operation. Before starting, confirm:

- Total concrete volume
- Cement quantity
- Sand and aggregate quantity
- Water supply
- Mixing capacity
- Labour
- Compaction equipment
- Access routes
- Formwork readiness
- Reinforcement inspection
- Weather conditions
- Curing materials

Running out of cement during a slab pour can create construction joints in the wrong location and affect quality. Order and prepare materials with an appropriate site contingency.

## Store cement correctly

Cement should arrive in good condition and remain dry until use.

Store bags:

- Inside a covered area
- On raised timber or pallets
- Away from walls
- Protected from ground moisture
- In stable stacks
- In a way that allows older stock to be used first

Do not place bags directly on soil or a damp floor.

## Avoid excess water

Adding too much water may make concrete easier to place, but it can reduce strength and durability. Use the water quantity in the approved mix design. Account for moisture in aggregates where required.

Do not judge a mix only by appearance. Consistent batching and controlled water are essential.

## Compact and cure correctly

After placement, concrete must be compacted to reduce trapped air and create a dense mass. The method should suit the work and avoid damaging reinforcement or formwork.

Curing should begin at the correct time and continue for the period required by the specification. Protect the slab from rapid moisture loss, direct heat, wind and early traffic.

## Use the calculator responsibly

A good slab calculator should show:

- Dimensions entered
- Total wet volume
- Assumed calculation method
- Wastage percentage
- Estimated cement bags
- Estimated sand and aggregate
- Recommended product
- Disclaimer
- Quote conversion action

The result should be easy to download and share with the sales team, engineer, contractor or quantity surveyor.

## Final planning checklist

Before ordering cement for a slab, confirm:

1. Approved length, width and thickness
2. Additional beams and thickened areas
3. Openings to exclude
4. Concrete mix design
5. Cement grade
6. Wastage allowance
7. Bag size
8. Storage capacity
9. Pour sequence
10. Curing plan

Material calculation is one part of quality construction. Accurate dimensions, correct mix design, good materials, controlled water, proper compaction and curing must all work together.`;

const article4Content = `# Seven Cement Storage Mistakes That Can Affect Quality

Cement is designed to react with water. That reaction is essential when concrete or mortar is being mixed, but it becomes a problem when moisture reaches the cement before use.

Poor storage can lead to hardened lumps, damaged packaging, difficult batching and reduced confidence in the material. A simple storage plan protects product quality and helps the site use stock in an organised way.

## Mistake 1: Placing bags directly on the floor

Concrete floors can carry moisture, especially in ground-level stores and during wet weather. Soil floors create an even greater risk.

When cement bags sit directly on the floor, moisture can move into the packaging and begin affecting the cement.

### Better practice

Place bags on dry pallets or a raised timber platform. The platform should be stable, strong and high enough to separate the bags from possible dampness.

Inspect the area before delivery. A clean floor is not automatically a dry floor.

## Mistake 2: Stacking bags against external walls

External walls may become damp from rain, poor drainage or temperature changes. Bags touching a wall can absorb moisture over time.

Tight wall contact also reduces airflow and makes inspection difficult.

### Better practice

Leave a clear gap between cement stacks and external walls. Keep enough space for staff to inspect the bags and maintain the storage area.

## Mistake 3: Leaving cement exposed to rain or humidity

Cement bags should not be left outdoors without reliable protection. A light plastic sheet placed over a loose stack may not protect the sides or the base. Wind can lift the cover, while water can collect underneath.

### Better practice

Use an enclosed, roofed and well-ventilated store. Where temporary storage is unavoidable, use a raised platform, waterproof covering and side protection, then move the bags into proper storage as quickly as possible.

## Mistake 4: Building unstable or oversized stacks

Very high stacks can become unstable and create a safety risk. They can also compress lower bags, damage packaging and make stock rotation difficult.

A badly arranged stack may collapse when bags are removed from one side.

### Better practice

Use stable stacking patterns, follow site safety rules and keep the stack within a manageable height. Train workers to remove bags evenly and avoid creating unsupported sections.

Maintain clear walkways around stacks.

## Mistake 5: Ignoring damaged bags

A torn bag can lose material and allow moisture or contamination to enter. Moving it carelessly may spread cement dust and create a housekeeping problem.

### Better practice

Inspect bags during delivery. Separate damaged bags, protect the remaining material and report significant damage to the responsible person.

Do not mix contaminated or moisture-damaged cement into work without appropriate review.

## Mistake 6: Using new stock before old stock

When deliveries are placed in front of older stock, workers naturally take the easiest bags first. Older cement remains at the back and may stay in storage too long.

### Better practice

Use a first-in, first-out system. Mark delivery dates, organise stacks by batch and make older approved stock accessible.

Good stock rotation reduces waste and makes inventory easier to manage.

## Mistake 7: Keeping cement for too long without inspection

Cement should be used while it remains in good condition. Storage time, humidity, packaging condition and store quality all matter.

A bag that looks closed may still have absorbed moisture.

### Better practice

Inspect stock regularly. Check for:

- Hard lumps
- Torn packaging
- Damp areas
- Water stains
- Unusual bag deformation
- Pest or physical damage

When product condition is uncertain, consult the supplier or technical team before use.

## Other common storage problems

### Poor roof drainage

A roof may look sound during dry weather but leak during heavy rain. Inspect gutters, roof sheets and drainage around the store.

### No ventilation

A sealed, humid room can trap moisture. Ventilation should reduce humidity without allowing rain to enter.

### Cement stored with liquids

Do not store cement beside water containers, fuel, chemicals or products that may leak or contaminate the bags.

### No delivery inspection

Count and inspect bags during receipt. Record damaged stock immediately rather than discovering it during use.

### Dust and poor housekeeping

Keep the store clean. Excess cement dust can hide dampness, damage and trip hazards.

## Safe handling matters

Cement is heavy and can create dust during handling. Workers should follow approved lifting practices and use appropriate personal protective equipment.

Relevant protection may include:

- Gloves
- Eye protection
- Dust protection
- Safety footwear
- Suitable work clothing

Avoid throwing bags or dragging them across rough surfaces.

## A practical storage checklist

Before cement arrives:

1. Confirm the store is dry
2. Repair roof leaks
3. Raise the storage platform
4. Clear space from walls
5. Prepare safe access
6. Mark the delivery area

During delivery:

1. Count bags
2. Inspect packaging
3. Record batch and date where available
4. Separate damaged bags
5. Stack safely

During storage:

1. Keep the area dry
2. Inspect for moisture
3. Maintain stable stacks
4. Use older stock first
5. Keep doors and covers secure
6. Record stock movements

## Protect the product before it reaches the mix

Cement quality is not protected only at the factory. Transporters, dealers, storekeepers, contractors and site teams all play a role.

A dry, organised store is a small investment compared with the cost of wasted materials or poor construction. Protect every bag until the moment it is opened and mixed.`;

const article5Content = `# What Makes Strong and Durable Concrete?

Concrete is one of the most widely used construction materials because it can be shaped, reinforced and designed for many applications. Its performance, however, depends on more than the cement bag.

Strong and durable concrete is the result of correct materials, an approved design and disciplined work at every stage.

## Start with the project requirements

Concrete for a simple walkway is not designed in the same way as concrete for a bridge, structural column or industrial floor.

Before mixing begins, the project should define:

- Required concrete strength
- Exposure conditions
- Structural role
- Workability
- Placement method
- Maximum aggregate size
- Curing requirements
- Testing requirements

The approved drawings and specifications should guide the work.

## Select the right cement

Cement provides the binding action that holds concrete together. The product should match the application and specification.

Camel Cement Grade 42.5R supports rapid early strength and demanding applications. Grade 42.5N provides strong long-term structural performance. Grade 32.5R is an all-purpose option for a broad range of general work. Grade 32.5N provides good workability for masonry, paving, stabilisation and suitable site applications.

Using a higher grade does not automatically correct a poor mix or weak site process.

## Use suitable aggregates

Aggregates make up a large part of concrete volume. Their quality has a major effect on strength, workability and durability.

Good aggregates should be:

- Clean
- Strong
- Durable
- Properly graded
- Free from harmful clay, organic matter and contamination
- Suitable in size and shape for the work

Poorly graded aggregates create more voids and may require additional paste and water. Dirty aggregates can interfere with the bond between cement paste and aggregate.

## Use clean water

Water starts the chemical reaction that allows cement to harden. It also affects workability.

Water used for concrete should be suitable for the approved mix. Contaminated water may affect setting, strength or durability.

The quantity matters as much as the quality.

## Control the water-cement ratio

The water-cement ratio is one of the most important factors in concrete quality. Excess water may make fresh concrete appear easier to place, but it can leave more pores after hardening.

Too much water can contribute to:

- Reduced strength
- Increased permeability
- Surface dusting
- Shrinkage cracking
- Lower durability
- Segregation

Do not add water casually to improve workability. Use an approved mix design and suitable admixtures where specified.

## Measure materials accurately

Inconsistent batching produces inconsistent concrete.

Use reliable measurement methods for:

- Cement
- Sand
- Coarse aggregate
- Water
- Admixtures

Avoid using random container sizes without calibration. Account for moisture in sand and aggregates where required, because wet aggregates already contain water.

## Mix thoroughly

The purpose of mixing is to distribute cement, water and aggregates evenly.

Poor mixing can create:

- Dry pockets
- Uneven cement distribution
- Variable workability
- Weak areas
- Inconsistent appearance

Use equipment of suitable capacity and follow a consistent mixing sequence and duration.

## Transport without delay or segregation

Fresh concrete should reach the placement location without losing uniformity.

Avoid:

- Long uncontrolled delays
- Dropping concrete from excessive height
- Allowing coarse aggregate to separate
- Adding water during transport without approval
- Contamination from dirty equipment

Plan access before mixing begins.

## Place concrete correctly

Place concrete as close as practical to its final position. Work in a controlled sequence and avoid creating unplanned cold joints.

Formwork should be stable, aligned, clean and properly supported. Reinforcement should be inspected and positioned before the pour.

## Compact the concrete

Fresh concrete contains trapped air. Proper compaction helps the concrete fill the formwork, surround reinforcement and form a dense mass.

Insufficient compaction can cause:

- Honeycombing
- Voids
- Poor reinforcement bond
- Reduced strength
- Increased water penetration
- Weak edges

Excessive vibration can also create segregation. Use the correct method and trained operators.

## Finish at the right time

Finishing should suit the surface and application. Working the surface too early can bring excess water and fine material to the top. Delayed finishing can make the surface difficult to close.

Avoid sprinkling dry cement onto wet concrete to absorb surface water. This can create a weak and dusty layer.

## Cure the concrete

Curing protects concrete while hydration continues. It helps retain moisture and control temperature.

Poor curing can reduce the benefit of good materials and careful batching.

Common curing methods include:

- Water curing
- Wet coverings
- Plastic sheeting
- Approved curing compounds
- Keeping formwork in place where suitable

The method and duration should follow the specification and site conditions.

## Protect early-age concrete

Fresh and young concrete can be damaged by:

- Direct sun
- Strong wind
- Heavy rain
- Vibration
- Early loading
- Impact
- Rapid drying

Plan protection before the pour begins.

## Test and record

Quality control may include:

- Slump or workability checks
- Cube or cylinder strength tests
- Batch records
- Material inspection
- Temperature records
- Curing records
- Visual inspection

Testing does not improve concrete after it is placed, but it helps verify whether the process is achieving the required result.

## The full quality chain

Strong concrete comes from a chain of correct decisions:

1. Clear design requirements
2. Suitable cement
3. Clean and well-graded aggregates
4. Suitable water
5. Controlled water-cement ratio
6. Accurate batching
7. Thorough mixing
8. Careful transport and placement
9. Proper compaction
10. Timely finishing
11. Effective curing
12. Quality testing

A failure at any stage can weaken the final result. Good concrete is not produced by one ingredient alone. It is produced by a complete process.`;

const article6Content = `# Why Curing Is Essential After Concrete Placement

The work is not finished when concrete has been mixed, placed and levelled. One of the most important stages begins immediately afterwards: curing.

Curing protects concrete while cement continues reacting with water. This reaction, called hydration, helps concrete develop strength and a dense internal structure.

When fresh concrete loses moisture too quickly, the reaction is interrupted and the surface may be damaged.

## What curing means

Curing means maintaining suitable moisture and temperature conditions in concrete for the required period after placement.

The objective is to support continued hydration and protect the concrete from rapid drying, temperature extremes and early physical damage.

Curing is not the same as simply allowing concrete to dry. In fact, uncontrolled drying is one of the problems curing is designed to prevent.

## Why concrete needs moisture

Cement reacts with water. Some water provides workability during mixing, while part of it is needed for hydration.

If water leaves the concrete too quickly, especially from the surface, hydration may slow before the concrete has developed the required properties.

Effective curing can support:

- Strength development
- Surface hardness
- Reduced permeability
- Better durability
- Improved resistance to dusting
- Reduced plastic shrinkage cracking
- Better abrasion resistance
- More consistent surface quality

## When curing should begin

Curing should begin as soon as the concrete surface is ready for protection and the selected method will not damage it.

The exact timing depends on:

- Concrete type
- Weather
- Surface finish
- Element shape
- Curing method
- Project specification

The site team should prepare curing materials before concrete placement begins. Waiting until the next day can be too late in hot, dry or windy conditions.

## Common curing methods

### Water curing

Water curing keeps the concrete surface continuously wet. Methods include ponding, spraying and controlled wetting.

It can be highly effective when water is available and the method is managed consistently. Intermittent wetting that allows repeated drying may be less effective than continuous moisture.

### Wet coverings

Wet hessian, fabric or other approved absorbent coverings can retain moisture on the surface.

Coverings must remain wet and should be placed carefully to avoid marking fresh concrete.

### Plastic sheeting

Plastic sheets reduce evaporation by trapping moisture.

Sheets should cover the surface completely and be secured against wind. Overlaps should be adequate. Dark sheets can increase heat in direct sunlight, so material and conditions should be considered.

### Curing compounds

Approved curing compounds form a membrane that reduces moisture loss.

They should be applied at the correct rate and time. Compatibility with later finishes, coatings or treatments must be checked.

### Formwork retention

Formwork can help reduce moisture loss from vertical surfaces. Exposed areas still require protection, and removal timing should follow the approved construction plan.

## Curing different elements

### Slabs

Slabs have a large exposed surface area and can lose moisture quickly. Protect them from sun and wind, begin curing promptly and prevent early traffic.

### Columns and walls

Vertical elements can be cured using retained formwork, wet coverings, wrapping, spraying or approved compounds. Pay attention to exposed tops and edges.

### Beams

Beams require protection on exposed surfaces and careful coordination with formwork removal.

### Precast products

Precast production often uses controlled curing processes to achieve consistent results and efficient cycles. The method must match the product design and quality plan.

### Blocks and pavers

Block and paving products need controlled curing and protection from rapid drying. Early handling should not damage edges or interfere with strength development.

## Weather affects curing

### Hot weather

Heat, direct sunlight and wind increase evaporation. Prepare shade, water, covers and labour before placement. Avoid delays in applying protection.

### Windy weather

Wind can remove moisture even when air temperature is moderate. Use windbreaks and prompt surface protection.

### Rain

Heavy rain can damage fresh concrete before it has set. Protect the surface without trapping water that affects finishing.

### Cool conditions

Low temperatures slow strength development. Follow the project specification and protect concrete from harmful temperature conditions.

## Problems caused by poor curing

### Surface cracking

Rapid moisture loss can contribute to plastic shrinkage cracks, especially on slabs.

### Dusting

A weak surface may produce powder under traffic or abrasion.

### Reduced strength

Inadequate moisture can limit hydration and reduce achieved strength.

### Increased permeability

Poorly cured concrete may contain a less dense pore structure, allowing water and harmful substances to enter more easily.

### Lower durability

The combined effects of cracking, permeability and weak surfaces can reduce service life.

### Poor appearance

Uneven curing can create colour variation, surface marks and inconsistent finishing.

## Curing and rapid-strength cement

Rapid early strength does not eliminate curing. A rapid-strength cement may develop early strength more quickly, but the concrete still needs proper moisture and temperature control.

Do not remove protection or load concrete early without following the approved construction programme and professional guidance.

## Prepare a curing plan

A curing plan should identify:

- Element to be cured
- Start time
- Method
- Required duration
- Materials and equipment
- Water source
- Responsible person
- Inspection frequency
- Weather response
- Protection from traffic and damage

Assigning responsibility is important. When everyone assumes another person is handling curing, it may not happen consistently.

## Practical curing checklist

Before placement:

1. Select the curing method
2. Prepare water, covers or compound
3. Check the weather
4. Assign responsibility
5. Plan access and protection

After placement:

1. Monitor the surface
2. Begin protection at the correct time
3. Maintain continuous conditions
4. Inspect edges and exposed areas
5. Prevent early traffic and loading
6. Record the curing process where required

## Protect the investment

Cement, aggregates, reinforcement, formwork, transport and labour all represent a major investment. Curing protects that investment at a relatively low cost.

Good concrete needs good materials and good site practice. Proper curing is the final step that allows those earlier decisions to deliver the intended result.`;

export const articles: Article[] = [
  {
    slug: "camel-cement-customer-appreciation-cocktail",
    image: "/blog-images/customer-appreciation-unveiling.jpg",
    title: "Camel Cement Customer Appreciation Cocktail",
    excerpt:
      "At our Camel Cement Customer Appreciation Cocktail, we came together with customers and partners and presented awards in recognition of their contribution to our growth.",
    category: "Events & Activities",
    seoTitle: "Camel Cement Customer Appreciation Cocktail",
    seoDescription:
      "Camel Cement thanked its customers and partners with awards at its Customer Appreciation Cocktail and unveiled new bags for its seven cement brands.",
    readingMinutes: 1,
    // The event was on 1 December; the story says "yesterday", so it is dated the 2nd.
    publishedAt: "2026-12-02",
    author: "Camel Cement",
    contentMd: customerAppreciationContent,
    gallery: [
      {
        src: "/blog-images/customer-appreciation-guests.jpg",
        alt: "Hosts and guests on stage at the Camel Cement Customer Appreciation Cocktail",
      },
      {
        src: "/blog-images/customer-appreciation-gift.jpg",
        alt: "A guest receives a Camel Cement gift bag at the Customer Appreciation Cocktail",
      },
    ],
    finalCta: { label: "Explore Camel Cement Products", href: "/products" },
  },
  {
    slug: "african-company-of-the-year-2026",
    image: "/blog-images/award-2026.jpg",
    title: "Camel Cement Wins African Company of the Year 2026",
    excerpt:
      "Winning African Company of the Year Awards 2026 is a reflection of what Camel Cement stands for every single day: consistency, quality and trust.",
    category: "Company News",
    seoTitle: "Camel Cement Wins African Company of the Year 2026",
    seoDescription:
      "Camel Cement has been named African Company of the Year 2026, a recognition earned through consistency, quality and the trust of builders across Tanzania.",
    readingMinutes: 2,
    publishedAt: "2026-07-09",
    author: "Camel Cement",
    contentMd: awardArticleContent,
    finalCta: { label: "Explore Camel Cement Products", href: "/products" },
  },
  {
    slug: "how-to-choose-the-right-cement",
    image: "/blog-images/new-range-seven-bags.jpg",
    title: "How to Choose the Right Cement for Your Construction Project",
    excerpt:
      "Different construction activities require different cement characteristics. This guide explains how strength class, early strength development and project type can help you make a better choice.",
    category: "Product Guidance",
    seoTitle: "How to Choose the Right Cement in Tanzania",
    seoDescription:
      "Learn how to choose cement for foundations, slabs, columns, blocks, plastering, roads and other construction work in Tanzania.",
    readingMinutes: 8,
    publishedAt: "2026-06-05",
    author: "Camel Cement",
    contentMd: article1Content,
    finalCta: { label: "Find the Right Camel Cement Product", href: "/products" },
  },
  {
    slug: "42-5-and-32-5-cement-grades-explained",
    image: "/blog-images/new-range-grades.jpg",
    title: "42.5 and 32.5 Cement Grades Explained",
    excerpt:
      "The numbers and letters printed on a cement bag communicate important performance information. Learn what 32.5, 42.5, N and R mean.",
    category: "Product Guidance",
    seoTitle: "Difference Between 32.5 and 42.5 Cement",
    seoDescription:
      "Understand 32.5 and 42.5 cement grades, the meaning of N and R, and common applications for each product class.",
    readingMinutes: 8,
    publishedAt: "2026-06-12",
    author: "Camel Cement",
    contentMd: article2Content,
    finalCta: { label: "Compare Camel Cement Grades", href: "/products#compare" },
  },
  {
    slug: "how-to-estimate-cement-for-a-concrete-slab",
    image: "/blog-images/slab-estimate.jpg",
    title: "How to Estimate Cement for a Concrete Slab",
    excerpt:
      "Accurate material planning helps control waste, cost and construction delays. Learn the information needed to estimate cement for a concrete slab.",
    category: "Construction Knowledge",
    seoTitle: "How to Calculate Cement for a Concrete Slab",
    seoDescription:
      "Learn how slab dimensions, thickness, concrete volume, mix design and wastage affect cement quantity estimates.",
    readingMinutes: 8,
    publishedAt: "2026-06-19",
    author: "Camel Cement",
    contentMd: article3Content,
    finalCta: { label: "Calculate Cement for Your Slab", href: "/calculator" },
  },
  {
    slug: "cement-storage-mistakes",
    image: "/blog-images/new-range-storage.jpg",
    title: "Seven Cement Storage Mistakes That Can Affect Quality",
    excerpt:
      "Cement can lose performance when exposed to moisture or stored incorrectly. Avoid these common storage mistakes on construction sites and in shops.",
    category: "Quality and Safety",
    seoTitle: "How to Store Cement Properly",
    seoDescription:
      "Learn seven common cement storage mistakes and practical ways to keep bags dry, organised and protected before use.",
    readingMinutes: 8,
    publishedAt: "2026-06-26",
    author: "Camel Cement",
    contentMd: article4Content,
    finalCta: { label: "Download Cement Storage Guidance", href: "/resources" },
  },
  {
    slug: "what-makes-strong-durable-concrete",
    image: "/blog-images/strong-concrete.jpg",
    title: "What Makes Strong and Durable Concrete?",
    excerpt:
      "Good cement is important, but durable concrete also depends on water, aggregates, proportioning, mixing, placement, compaction and curing.",
    category: "Construction Knowledge",
    seoTitle: "How to Make Strong and Durable Concrete",
    seoDescription:
      "Learn the key factors that influence concrete strength and durability, from cement selection and water control to compaction and curing.",
    readingMinutes: 8,
    publishedAt: "2026-07-02",
    author: "Camel Cement",
    contentMd: article5Content,
    finalCta: { label: "Explore Camel Cement Products", href: "/products" },
  },
  {
    slug: "why-concrete-curing-is-essential",
    image: "/blog-images/curing-essential.jpg",
    title: "Why Curing Is Essential After Concrete Placement",
    excerpt:
      "Concrete continues developing strength after placement. Proper curing helps retain moisture, reduce cracking and support long-term performance.",
    category: "Construction Knowledge",
    seoTitle: "Concrete Curing Methods and Why Curing Matters",
    seoDescription:
      "Learn why concrete needs curing, when to start, common curing methods and problems caused by rapid moisture loss.",
    readingMinutes: 8,
    publishedAt: "2026-07-08",
    author: "Camel Cement",
    contentMd: article6Content,
    finalCta: { label: "Use the Camel Cement Material Calculator", href: "/calculator" },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
