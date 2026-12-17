-- TANSTONE seed data
-- All factual claims limited to what is confirmed in the brief. Unverified
-- figures (capacities, locations, certifications, clients) are intentionally
-- omitted or marked pending confirmation, per the no-invented-data policy.

-- ---------------- Admin user ----------------
-- Password is stored as a salted PBKDF2 hash. Change it from Admin > Settings after first login.
INSERT OR IGNORE INTO admin_users (email, password_hash, name, role) VALUES
  ('admin@tanstone.com', 'pbkdf2$100000$29d7cc23c3849cf56b321b13c0f9d68b$34474570a4f49e215deb2f58d7910ce0ca218803ab72d2a0ff7c1d645e52299c', 'TANSTONE Admin', 'admin');

-- ---------------- Company settings ----------------
INSERT OR IGNORE INTO company_settings (key, value) VALUES
  ('logo_url', '/static/assets/images/branding/tanstone-logo.png'),
  ('company_name', 'TANSTONE'),
  ('company_descriptor', 'International Quarrying, Aggregates & Mineral Technologies'),
  ('contact_email', 'khaled.tolan@kemetworldwide.com'),
  ('phone_egypt', '+20 100 544 6096'),
  ('phone_tanzania', '+255 787 257 222'),
  ('phone_uganda', '+256 700 706 545'),
  ('whatsapp_egypt', 'https://wa.me/201005446096'),
  ('whatsapp_tanzania', 'https://wa.me/255787257222'),
  ('whatsapp_uganda', 'https://wa.me/256700706545');

-- ---------------- Product Categories ----------------
INSERT INTO product_categories (id, slug, name, short_description, description, hero_image, sort_order, meta_title, meta_description) VALUES
(1, 'concrete-aggregates', 'Concrete Aggregates', 'Crushed stone and gravel aggregates for structural and ready-mix concrete production.',
 'Our concrete aggregates are supplied in a range of sizes to support structural concrete, precast elements and ready-mix production, subject to approved mix design and project specification.',
 '/static/assets/images/site/aggregate-detail.jpg', 1,
 'Concrete Aggregates | TANSTONE', 'Crushed stone and gravel aggregates for concrete production, supplied subject to approved mix design.'),
(2, 'road-asphalt', 'Road & Asphalt Materials', 'Graded stone and crushed materials for road base, surfacing and asphalt production.',
 'Materials for road construction and asphalt production, including crusher run and graded stone, supplied to project specification and approved BOQ requirements.',
 '/static/assets/images/site/truck-closeup.jpg', 2,
 'Road & Asphalt Materials | TANSTONE', 'Graded stone and crushed aggregate materials for road base, surfacing and asphalt production.'),
(3, 'sub-base-earthworks', 'Sub-base & Earthworks', 'Crusher run, hardcore and graded materials for sub-base and earthworks applications.',
 'Materials used for sub-base layers, backfill and general earthworks. Technical specifications available upon request.',
 '/static/assets/images/site/quarry-cliff-face.jpg', 3,
 'Sub-base & Earthworks Materials | TANSTONE', 'Crusher run and graded materials for sub-base layers, backfill and earthworks.'),
(4, 'sand-fine-aggregates', 'Sand & Fine Aggregates', 'Washed and quarry sands for concrete, masonry and plastering applications.',
 'Fine aggregates including washed sand and quarry sand, supplied subject to confirmed availability and project requirements.',
 '/static/assets/images/site/crushed-stone-macro-soft.jpg', 4,
 'Sand & Fine Aggregates | TANSTONE', 'Washed and quarry sands for concrete, masonry and plastering, subject to confirmed availability.'),
(5, 'rock-mineral-materials', 'Rock & Mineral Materials', 'Quarry dust, crushed rock and mineral by-products for general construction use.',
 'A range of rock and mineral materials including quarry dust, produced as part of our crushing and screening process.',
 '/static/assets/images/site/crushed-stone-macro.jpg', 5,
 'Rock & Mineral Materials | TANSTONE', 'Quarry dust, crushed rock and mineral by-products for general construction applications.'),
(6, 'filtration-materials', 'Filtration Materials', 'Graded sand and gravel media for water filtration and treatment applications.',
 'Filtration-grade sand and gravel media intended for water treatment applications. Technical specifications available upon request.',
 '/static/assets/images/applications/drainage-trench-gravel.jpg', 6,
 'Filtration Materials | TANSTONE', 'Graded sand and gravel filtration media for water treatment applications.');

-- ---------------- Products ----------------
-- Concrete Aggregates (category 1)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(1, 1, 'crushed-aggregate-5-10mm', 'Crushed Aggregate 5–10mm', '5–10mm', 'Crushed Stone',
 'Fine crushed stone aggregate suitable for concrete mixes subject to approved mix design.',
 'Crushed Aggregate 5–10mm is a fine-graded crushed stone product used in structural and general concrete applications, subject to approved mix design and project specification. Supply is confirmed on a project-by-project basis.',
 '/static/assets/images/products/crushed-stone-texture.jpg', 1, 1, 'Crushed Aggregate 5–10mm | TANSTONE', 'Crushed stone aggregate 5-10mm for concrete, subject to approved mix design.'),
(2, 1, 'crushed-aggregate-10-20mm', 'Crushed Aggregate 10–20mm', '10–20mm', 'Crushed Stone',
 'Medium-graded crushed stone aggregate for structural concrete applications.',
 'Crushed Aggregate 10–20mm is widely used in structural concrete and precast applications, subject to approved mix design. Technical specifications available upon request.',
 '/static/assets/images/products/gravel-aggregate-pile.jpg', 1, 2, 'Crushed Aggregate 10–20mm | TANSTONE', 'Crushed stone aggregate 10-20mm for structural concrete applications.'),
(3, 1, 'crushed-aggregate-20-40mm', 'Crushed Aggregate 20–40mm', '20–40mm', 'Crushed Stone',
 'Coarse crushed stone aggregate for mass concrete and foundation works.',
 'Crushed Aggregate 20–40mm is typically specified for mass concrete, foundations and larger structural pours, subject to project-specific approval.',
 '/static/assets/images/concrete-aggregates/concrete-mix-aggregate.jpg', 1, 3, 'Crushed Aggregate 20–40mm | TANSTONE', 'Coarse crushed stone aggregate 20-40mm for mass concrete and foundations.');


-- Road & Asphalt (category 2)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(6, 2, 'crusher-run', 'Crusher Run', '0–40mm', 'Graded Crushed Stone',
 'Graded crushed stone used as a base and sub-base material for road construction.',
 'Crusher Run is a graded crushed stone product used extensively as a base or sub-base material in road construction, typically specified under the project BOQ or applicable road authority standard.',
 '/static/assets/images/road-materials/crusher-run-pile.jpg', 1, 1, 'Crusher Run | TANSTONE', 'Graded crusher run for road base and sub-base construction.'),
(7, 2, 'asphalt-aggregate', 'Asphalt Aggregate', 'Graded', 'Crushed Stone',
 'Graded crushed stone for hot-mix asphalt production.',
 'This graded crushed stone product is used as a component of hot-mix asphalt. Gradation is confirmed to the asphalt plant mix design and applicable road authority specification.',
 '/static/assets/images/applications/asphalt-paving-wirtgen.jpg', 1, 2, 'Asphalt Aggregate | TANSTONE', 'Graded crushed stone for hot-mix asphalt production.'),
(8, 2, 'road-base-material', 'Road Base Material', 'Graded', 'Crushed Stone',
 'Compactable graded stone for primary road base layers.',
 'Road Base Material is a compactable graded stone product intended for primary road base layers, subject to confirmed project specification and compaction requirements.',
 '/static/assets/images/applications/highway-construction.jpg', 1, 3, 'Road Base Material | TANSTONE', 'Compactable graded stone for primary road base layers.'),
(9, 2, 'surface-dressing-chips', 'Surface Dressing Chippings', '6–14mm', 'Crushed Stone',
 'Single-sized chippings for road surface dressing treatments.',
 'Surface Dressing Chippings are single-sized crushed stone chippings applied in road surface dressing (chip seal) treatments, subject to confirmed specification.',
 '/static/assets/images/road-materials/crusher-run-stone.jpg', 1, 4, 'Surface Dressing Chippings | TANSTONE', 'Single-sized chippings for road surface dressing treatments.');

-- Sub-base & Earthworks (category 3)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(10, 3, 'sub-base-grading', 'Sub-base Grading Material', 'Graded', 'Crushed Stone',
 'Graded material for compacted sub-base layers beneath pavements and slabs.',
 'Sub-base Grading Material is used beneath pavements, slabs and foundations to provide a stable compacted layer, subject to confirmed project specification.',
 '/static/assets/images/road-materials/crusher-run-stone.jpg', 1, 1, 'Sub-base Grading Material | TANSTONE', 'Graded material for compacted sub-base layers.'),
(11, 3, 'hardcore', 'Hardcore', 'Mixed/Crushed', 'Crushed Stone / Rubble',
 'Compactable fill material for foundations and general earthworks.',
 'Hardcore is a compactable fill material used in foundations and general earthworks. Composition and gradation are confirmed per source and project requirement.',
 '/static/assets/images/rock-materials/stone-quarry-blocks.jpg', 0, 2, 'Hardcore | TANSTONE', 'Compactable fill material for foundations and earthworks, subject to confirmed availability.'),
(12, 3, 'select-fill-material', 'Select Fill Material', 'Graded', 'Crushed Stone / Earth',
 'Engineered fill material for embankments and backfill.',
 'Select Fill Material is used in embankment construction and general backfill applications. Technical specifications available upon request.',
 '/static/assets/images/quarries/excavator-rocky-quarry.jpg', 1, 3, 'Select Fill Material | TANSTONE', 'Engineered fill material for embankments and backfill applications.'),
(13, 3, 'murram', 'Murram', 'Natural Gravel', 'Lateritic Gravel',
 'Natural lateritic gravel used in rural road and earthworks construction, subject to confirmed availability.',
 'Murram is a naturally occurring lateritic gravel used in rural road construction and general earthworks across East Africa. Availability is confirmed on a project and location basis.',
 '/static/assets/images/quarries/quarry-from-above.jpg', 0, 4, 'Murram | TANSTONE', 'Natural lateritic gravel for rural road and earthworks construction.');

-- Sand & Fine Aggregates (category 4)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(14, 4, 'washed-concrete-sand', 'Washed Concrete Sand', 'Fine', 'Washed Sand',
 'Washed sand suitable for structural concrete mixes, subject to approved mix design.',
 'Washed Concrete Sand is processed to reduce fines and organic content, intended for structural concrete applications subject to approved mix design.',
 '/static/assets/images/sand/washed-masonry-sand.jpg', 1, 1, 'Washed Concrete Sand | TANSTONE', 'Washed sand for structural concrete, subject to approved mix design.'),
(15, 4, 'plaster-sand', 'Plaster Sand', 'Fine', 'Washed Sand',
 'Fine washed sand for plastering and rendering applications.',
 'Plaster Sand is a fine washed sand product used in plastering and rendering applications. Technical specifications available upon request.',
 '/static/assets/images/sand/washed-plaster-sand.jpg', 1, 2, 'Plaster Sand | TANSTONE', 'Fine washed sand for plastering and rendering applications.'),
(16, 4, 'masonry-sand', 'Masonry Sand', 'Fine', 'Washed Sand',
 'Washed sand for mortar and masonry applications.',
 'Masonry Sand is used in mortar mixes and general masonry work. Technical specifications available upon request.',
 '/static/assets/images/sand/washed-masonry-sand.jpg', 1, 3, 'Masonry Sand | TANSTONE', 'Washed sand for mortar and masonry applications.'),
(17, 4, 'quarry-sand', 'Quarry Sand', 'Fine', 'Manufactured Sand',
 'Manufactured sand produced from crushing and screening operations.',
 'Quarry Sand (manufactured sand) is produced as part of our crushing and screening process, subject to confirmed availability and project requirement.',
 '/static/assets/images/quarry-dust/sand-texture-fine.jpg', 0, 4, 'Quarry Sand | TANSTONE', 'Manufactured sand produced from crushing and screening, subject to confirmed availability.'),
(18, 4, 'manufactured-sand', 'Manufactured Sand (M-Sand)', 'Fine', 'Manufactured Sand',
 'Crushed and graded manufactured sand as an alternative to natural sand.',
 'Manufactured Sand (M-Sand) is produced through controlled crushing and screening as an alternative to natural river sand, subject to confirmed availability.',
 '/static/assets/images/products/crushed-stone-texture.jpg', 0, 5, 'Manufactured Sand (M-Sand) | TANSTONE', 'Crushed and graded manufactured sand, subject to confirmed availability.');

-- Rock & Mineral Materials (category 5)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(19, 5, 'quarry-dust', 'Quarry Dust', 'Fine (<5mm)', 'Crushed Stone Fines',
 'Fine crushed stone by-product used as a construction filler material.',
 'Quarry Dust is a fine by-product of the crushing and screening process, used in applications such as blockwork bedding, backfill and general construction filling, subject to confirmed specification.',
 '/static/assets/images/quarry-dust/fine-gravel-texture.jpg', 1, 1, 'Quarry Dust | TANSTONE', 'Fine crushed stone by-product used as a construction filler material.'),
(20, 5, 'crushed-limestone', 'Crushed Limestone', 'Graded', 'Limestone',
 'Crushed limestone material, subject to confirmed source and availability.',
 'Crushed Limestone is sourced subject to confirmed quarry availability. Technical specifications available upon request.',
 '/static/assets/images/quarries/limestone-quarry-wall.jpg', 0, 2, 'Crushed Limestone | TANSTONE', 'Crushed limestone material, subject to confirmed source and availability.'),
(21, 5, 'granite-aggregate', 'Granite Aggregate', 'Graded', 'Granite',
 'Crushed granite aggregate, subject to confirmed source and availability.',
 'Granite Aggregate is sourced subject to confirmed quarry availability. Technical specifications available upon request.',
 '/static/assets/images/quarries/quarry-rock-face.jpg', 0, 3, 'Granite Aggregate | TANSTONE', 'Crushed granite aggregate, subject to confirmed source and availability.'),
(22, 5, 'gneiss-aggregate', 'Gneiss Aggregate', 'Graded', 'Gneiss',
 'Crushed gneiss rock aggregate, subject to confirmed source and availability.',
 'Gneiss Aggregate is sourced subject to confirmed quarry availability. Technical specifications available upon request.',
 '/static/assets/images/quarries/quarry-face-2.jpg', 0, 4, 'Gneiss Aggregate | TANSTONE', 'Crushed gneiss rock aggregate, subject to confirmed source and availability.'),
(23, 5, 'riprap-rock', 'Riprap / Armour Rock', 'Large / Graded', 'Crushed Rock',
 'Large graded rock used for erosion control and slope protection.',
 'Riprap / Armour Rock is used for erosion control, slope protection and drainage channel armouring, subject to confirmed sizing and availability.',
 '/static/assets/images/rock-materials/granite-raw-blocks.jpg', 1, 5, 'Riprap / Armour Rock | TANSTONE', 'Large graded rock for erosion control and slope protection.');

-- Filtration Materials (category 6)
INSERT INTO products (id, category_id, slug, name, size_grading, material_type, short_description, full_description, image_url, is_available, sort_order, meta_title, meta_description) VALUES
(24, 6, 'filter-sand', 'Filter Sand', 'Graded', 'Silica / Washed Sand',
 'Graded filter sand for water treatment filtration beds.',
 'Filter Sand is a graded media product intended for water treatment filtration beds. Technical specifications available upon request.',
 '/static/assets/images/filtration/water-filtration-media.jpg', 1, 1, 'Filter Sand | TANSTONE', 'Graded filter sand for water treatment filtration beds.'),
(25, 6, 'filter-gravel', 'Filter Gravel', 'Graded', 'Washed Gravel',
 'Graded support gravel for multi-layer filtration systems.',
 'Filter Gravel is used as a support media layer in multi-layer filtration systems. Technical specifications available upon request.',
 '/static/assets/images/filtration/filter-gravel-grading.jpg', 1, 2, 'Filter Gravel | TANSTONE', 'Graded support gravel for multi-layer filtration systems.'),
(26, 6, 'activated-support-media', 'Support Media', 'Graded', 'Gravel / Stone',
 'Graded support media for treatment plant filter vessels.',
 'Support Media is supplied for use in treatment plant filter vessels, subject to confirmed technical requirement.',
 '/static/assets/images/filtration/multimedia-filter-plant.jpg', 1, 3, 'Support Media | TANSTONE', 'Graded support media for treatment plant filter vessels.'),
(27, 6, 'drainage-aggregate', 'Drainage Aggregate', 'Graded', 'Crushed Stone / Gravel',
 'Free-draining graded aggregate for land and structural drainage.',
 'Drainage Aggregate is a free-draining graded product used in land drainage, French drains and structural drainage layers.',
 '/static/assets/images/applications/drainage-trench-gravel.jpg', 1, 4, 'Drainage Aggregate | TANSTONE', 'Free-draining graded aggregate for land and structural drainage.'),
(28, 6, 'septic-filter-media', 'Septic & Leach Field Media', 'Graded', 'Washed Gravel',
 'Washed graded gravel for septic and leach field systems.',
 'Septic & Leach Field Media is a washed, graded gravel product for use in septic drainage and leach field systems, subject to confirmed specification.',
 '/static/assets/images/filtration/sand-gravel-filter.jpg', 1, 5, 'Septic & Leach Field Media | TANSTONE', 'Washed graded gravel for septic and leach field systems.');

-- ---------------- Applications ----------------
INSERT INTO applications (id, slug, name, icon, description, sort_order) VALUES
(1, 'concrete', 'Ready-Mix Concrete', 'fa-solid fa-cubes', 'Aggregates and sand for ready-mix and structural concrete production.', 1),
(2, 'road-construction', 'Road Construction', 'fa-solid fa-road', 'Graded stone and crusher run for road base and sub-base layers.', 2),
(3, 'asphalt', 'Asphalt Production', 'fa-solid fa-trowel', 'Graded aggregate as a component in hot-mix asphalt.', 3),
(4, 'earthworks', 'Building Foundations', 'fa-solid fa-building', 'Fill and sub-base materials for foundation works.', 4),
(5, 'concrete-blocks', 'Concrete Blocks', 'fa-solid fa-border-all', 'Aggregate gradings used in concrete block and precast manufacturing.', 5),
(6, 'paving', 'Paving', 'fa-solid fa-road-circle-check', 'Materials for paving bases and surface courses.', 6),
(7, 'drainage', 'Drainage', 'fa-solid fa-water', 'Free-draining aggregate and filtration media for drainage systems.', 7),
(8, 'general-construction', 'Infrastructure Development', 'fa-solid fa-industry', 'General construction materials for infrastructure projects.', 8);

-- Product-Application relationships (indicative, non-exhaustive)
INSERT INTO product_applications (product_id, application_id) VALUES
(1,1),(2,1),(3,1),
(6,2),(7,3),(8,2),(9,2),
(10,2),(10,4),(11,4),(12,4),(13,2),
(14,1),(15,1),(16,1),
(19,5),(19,4),(23,7),
(24,7),(25,7),(26,7),(27,7),(28,7);

-- ---------------- Product Specifications ----------------
-- Policy: real technical data (sieve analysis, density, LAA, etc.) is NOT
-- fabricated. Each product gets a standards/mix-design note and otherwise
-- points users to "available upon request".
INSERT INTO product_specifications (product_id, label, value, sort_order)
SELECT id, 'Applicable Standard', 'Project BOQ / applicable national specification', 1 FROM products;
INSERT INTO product_specifications (product_id, label, value, sort_order)
SELECT id, 'Material Source', 'Confirmed per order and project location', 2 FROM products;

-- ---------------- Material density reference table (Volume Calculator) ----------------
-- NOTE: Generic published engineering reference ranges, clearly presented as
-- general industry approximations — not TANSTONE lab-tested results.
INSERT INTO material_density (material_name, bulk_density_kg_m3, notes, is_published, sort_order) VALUES
('Crushed Stone Aggregate (general)', 1600, 'General industry reference range (1,500–1,700 kg/m³). Confirm with TANSTONE for project-specific material.', 1, 1),
('Crusher Run / Road Base', 1800, 'General industry reference range (1,700–2,000 kg/m³). Confirm with TANSTONE for project-specific material.', 1, 2),
('Washed Sand', 1500, 'General industry reference range (1,400–1,600 kg/m³). Confirm with TANSTONE for project-specific material.', 1, 3),
('Quarry Dust', 1450, 'General industry reference range (1,350–1,550 kg/m³). Confirm with TANSTONE for project-specific material.', 1, 4),
('Gravel (general)', 1650, 'General industry reference range (1,500–1,800 kg/m³). Confirm with TANSTONE for project-specific material.', 1, 5);

-- ---------------- Quarry Locations (placeholder, pending confirmation) ----------------
INSERT INTO quarry_locations (id, name, region, country, description, status, is_published, sort_order) VALUES
(1, 'To be confirmed', 'To be confirmed', 'To be confirmed', 'Quarry location information is pending confirmation and will be published once verified.', 'Information pending confirmation', 0, 1);

-- ---------------- Equipment & Fleet (none published — awaiting confirmed data) ----------------
-- Intentionally left unpublished: TANSTONE does not claim specific equipment
-- ownership, fleet counts, or capacities without confirmed data.

-- ---------------- Articles (12 technical resources) ----------------
INSERT INTO articles (id, slug, title, excerpt, content, image_url, category, related_product_ids, meta_title, meta_description, is_published, sort_order) VALUES
(1, 'understanding-construction-aggregate-sizes', 'Understanding Construction Aggregate Sizes',
 'A guide to common aggregate size classifications used across concrete, road and earthworks applications.',
 '<p>Construction aggregates are classified by particle size, which directly affects their structural performance, workability and suitability for a given application. Common classifications range from fine aggregates (sand, below 5mm) to coarse aggregates such as 10mm, 20mm and 40mm crushed stone.</p><p>Selecting the correct size grading depends on the application: fine aggregates are used in plastering and mortar, while coarser gradings are typically specified for structural concrete, mass concrete pours, and road base layers. Always confirm the required grading against the project specification or approved mix design before ordering.</p><p>TANSTONE supplies a range of graded aggregates subject to project-specific confirmation. For technical guidance on selecting the right product for your application, contact our team or use our Aggregate Finder tool.</p>',
 '/static/assets/images/products/gravel-aggregate-pile.jpg', 'Aggregates', '[1,2,3]',
 'Understanding Construction Aggregate Sizes | TANSTONE', 'A guide to common construction aggregate size classifications and their applications.', 1, 1),
(2, '10mm-vs-20mm-vs-40mm-aggregates', '10mm vs 20mm vs 40mm Aggregates: Choosing the Right Grading',
 'Comparing common crushed stone gradings and their typical use cases in concrete construction.',
 '<p>The choice between 10mm, 20mm and 40mm crushed aggregate is largely driven by the structural requirements of the concrete element being cast and the approved mix design. Smaller gradings such as 10mm are often used in thinner structural sections or where reinforcement spacing is tight, while 20mm is a common general-purpose size for structural concrete.</p><p>40mm aggregate is typically reserved for mass concrete pours such as large foundations, where larger particle sizes help reduce cement content and shrinkage, subject to engineering approval.</p><p>Ultimately, the correct grading should always be confirmed against the project specification, structural drawings and approved mix design — never assumed. TANSTONE can advise on available gradings for your project; final technical specifications are available upon request.</p>',
 '/static/assets/images/site/crushed-stone-macro-2.jpg', 'Aggregates', '[1,2,3]',
 '10mm vs 20mm vs 40mm Aggregates | TANSTONE', 'Comparing crushed stone gradings and their typical use cases in concrete construction.', 1, 2),
(3, 'what-is-crusher-run', 'What Is Crusher Run and Where Is It Used?',
 'An overview of crusher run as a graded base material for road and earthworks construction.',
 '<p>Crusher run is a graded mixture of crushed stone ranging from coarse particles down to fine dust, produced directly from the crushing and screening process. Its graded composition allows it to compact well, making it a common choice for road base, sub-base and general earthworks applications.</p><p>Because crusher run contains a range of particle sizes, it typically requires less additional compaction material than single-sized aggregates. Specification requirements vary by project and road authority, so gradation should always be confirmed against the applicable standard or project BOQ.</p><p>TANSTONE supplies crusher run subject to project specification. Contact our team for guidance on confirming the right material for your road or earthworks project.</p>',
 '/static/assets/images/site/truck-closeup.jpg', 'Road Construction', '[6]',
 'What Is Crusher Run? | TANSTONE', 'An overview of crusher run as a graded base material for road and earthworks construction.', 1, 3),
(4, 'understanding-road-sub-base', 'Understanding Road Sub-base Layers',
 'The role of sub-base materials in road pavement structure and performance.',
 '<p>A road pavement structure typically consists of several layers, with the sub-base providing a stable foundation beneath the base course and surfacing. The sub-base distributes traffic loads to the underlying subgrade and helps control moisture within the pavement structure.</p><p>Materials used for sub-base construction are generally required to meet specific grading, compaction and bearing capacity requirements set by the relevant road authority or project specification. These requirements vary significantly by jurisdiction and project type.</p><p>TANSTONE supplies sub-base grading materials subject to confirmed project specification. Technical specifications available upon request.</p>',
 '/static/assets/images/site/quarry-cliff-face.jpg', 'Road Construction', '[10]',
 'Understanding Road Sub-base Layers | TANSTONE', 'The role of sub-base materials in road pavement structure and performance.', 1, 4),
(5, 'quarry-dust-vs-washed-sand', 'Quarry Dust vs Washed Sand: Key Differences',
 'Comparing two common fine construction materials and their typical applications.',
 '<p>Quarry dust and washed sand are both fine construction materials, but they differ in origin and typical use. Quarry dust is a by-product of the crushing and screening process, consisting of fine, angular particles. Washed sand, by contrast, is processed to remove excess fines and organic material, generally producing a more consistent, rounded particle profile suited to concrete and plastering mixes.</p><p>Because of their different particle characteristics, these materials are not always interchangeable — the correct choice depends on the application and should be confirmed against the project specification or approved mix design.</p><p>TANSTONE supplies both quarry dust and washed sand subject to confirmed availability. Contact our team to discuss which material suits your project.</p>',
 '/static/assets/images/site/crushed-stone-macro.jpg', 'Materials', '[19,14]',
 'Quarry Dust vs Washed Sand | TANSTONE', 'Comparing quarry dust and washed sand as fine construction materials.', 1, 5),
(6, 'aggregate-gradation-explained', 'Aggregate Gradation Explained',
 'What gradation means and why it matters for construction material performance.',
 '<p>Gradation refers to the distribution of particle sizes within an aggregate sample, usually determined through sieve analysis. A well-graded aggregate contains a range of particle sizes that pack together efficiently, reducing voids and improving strength and durability.</p><p>Poorly graded aggregates — either too uniform or missing certain size fractions — can lead to reduced compaction, increased void content, and compromised performance in concrete or pavement applications.</p><p>Gradation requirements are set by project specifications and relevant standards, and should always be verified through laboratory testing where required. TANSTONE can provide guidance on available gradings; detailed sieve analysis results are available upon request where applicable.</p>',
 '/static/assets/images/site/crusher-closeup.jpg', 'Quality & Testing', '[]',
 'Aggregate Gradation Explained | TANSTONE', 'What gradation means and why it matters for construction material performance.', 1, 6),
(7, 'how-to-estimate-aggregate-volumes', 'How to Estimate Aggregate Volumes for Your Project',
 'A practical approach to estimating the volume and tonnage of aggregate required for a project.',
 '<p>Estimating aggregate volume typically starts with calculating the area and depth of the application — for example, a sub-base layer or a concrete slab — then converting that volume into an estimated weight using an appropriate bulk density figure for the material in question.</p><p>Bulk density varies by material type and can also vary with moisture content and compaction, so published reference ranges should be treated as general guidance only. For precise project quantities, always confirm with your supplier and, where critical, verify with laboratory testing.</p><p>TANSTONE provides a Volume Calculator tool using general industry reference densities to help with preliminary estimates. Final quantities and pricing should always be confirmed through a formal quotation.</p>',
 '/static/assets/images/quality-laboratory/scientist-lab.jpg', 'Guides', '[]',
 'How to Estimate Aggregate Volumes | TANSTONE', 'A practical approach to estimating aggregate volume and tonnage for construction projects.', 1, 7),
(8, 'understanding-sieve-analysis', 'Understanding Sieve Analysis',
 'An introduction to sieve analysis testing and its role in material quality control.',
 '<p>Sieve analysis is a laboratory procedure used to determine the particle size distribution of an aggregate sample by passing it through a series of sieves with progressively smaller openings. The resulting gradation curve is compared against specification limits to assess suitability for a given application.</p><p>This testing is a core part of quality control for aggregates used in concrete, asphalt and road construction, helping to verify that materials meet the gradation requirements set out in the relevant standard or project specification.</p><p>Where laboratory sieve analysis results are required for a specific order, please contact TANSTONE directly — specific test results are provided upon request rather than published generically, to ensure accuracy for the batch supplied.</p>',
 '/static/assets/images/site/crushing-conveyor.jpg', 'Quality & Testing', '[]',
 'Understanding Sieve Analysis | TANSTONE', 'An introduction to sieve analysis testing and its role in aggregate quality control.', 1, 8),
(9, 'aggregates-for-ready-mix-concrete', 'Selecting Aggregates for Ready-Mix Concrete',
 'Key considerations when sourcing aggregates for ready-mix concrete plants.',
 '<p>Ready-mix concrete producers rely on consistent aggregate gradation, cleanliness and supply reliability to maintain mix design performance batch after batch. Variability in aggregate properties can directly affect workability, strength development and finish quality.</p><p>Key considerations include particle shape, grading consistency, moisture content and freedom from deleterious materials such as clay or organic matter. These properties should be verified against the ready-mix plant specific mix design requirements.</p><p>TANSTONE works with ready-mix producers to supply aggregates subject to confirmed specification and approved mix design. Contact our technical team to discuss your plant requirements.</p>',
 '/static/assets/images/applications/concrete-mixer-site.jpg', 'Aggregates', '[1,2,3]',
 'Selecting Aggregates for Ready-Mix Concrete | TANSTONE', 'Key considerations when sourcing aggregates for ready-mix concrete plants.', 1, 9),
(10, 'construction-materials-for-road-infrastructure', 'Construction Materials for Road Infrastructure Projects',
 'An overview of the range of materials used across different layers of road infrastructure.',
 '<p>Road infrastructure projects typically require a range of different materials across the pavement structure — from sub-base and base course materials through to surfacing aggregate and, where applicable, asphalt aggregate. Each layer has distinct material property requirements.</p><p>Coordinating material supply across these different layers requires an understanding of each layer''s function, the applicable road authority standards, and project-specific specifications. Working with a single supplier capable of providing a consistent range of materials can help simplify logistics and quality control.</p><p>TANSTONE supplies a range of road construction materials subject to project specification. Contact our team to discuss your infrastructure project requirements.</p>',
 '/static/assets/images/applications/highway-construction.jpg', 'Road Construction', '[6,7,8,9]',
 'Construction Materials for Road Infrastructure | TANSTONE', 'An overview of materials used across different layers of road infrastructure projects.', 1, 10),
(11, 'understanding-bulk-density', 'Understanding Bulk Density in Construction Materials',
 'What bulk density means, how it is measured, and why it matters for material estimation.',
 '<p>Bulk density describes the mass of a material per unit volume, including the void spaces between particles. It is a key property used in converting between volume and weight when estimating material quantities for a project.</p><p>Bulk density can vary based on particle size, shape, moisture content and degree of compaction, meaning published reference values should be treated as general approximations rather than exact figures for a specific batch or source.</p><p>For project estimation, TANSTONE''s Volume Calculator tool uses general industry reference density ranges. For critical calculations, we recommend confirming density with laboratory testing of the specific material to be supplied.</p>',
 '/static/assets/images/site/quarry-aerial.jpg', 'Quality & Testing', '[]',
 'Understanding Bulk Density | TANSTONE', 'What bulk density means and why it matters for construction material estimation.', 1, 11),
(12, 'selecting-materials-for-drainage-applications', 'Selecting Materials for Drainage Applications',
 'Guidance on choosing aggregate and filtration media for drainage and water treatment applications.',
 '<p>Drainage applications — from land drainage and French drains to septic leach fields and water filtration systems — rely on free-draining, graded aggregate or sand media to allow water to pass through while retaining structural stability or filtering effectiveness.</p><p>The correct material grading depends on the specific application: coarser graded stone is typically used for drainage channel bedding, while finer graded sand and gravel media are used in filtration beds. Requirements should always be confirmed against the relevant design specification or water treatment standard.</p><p>TANSTONE supplies a range of drainage and filtration materials subject to confirmed specification. Contact our team for guidance on selecting the right media for your application.</p>',
 '/static/assets/images/applications/drainage-trench-gravel.jpg', 'Drainage & Filtration', '[24,25,27,28]',
 'Selecting Materials for Drainage Applications | TANSTONE', 'Guidance on choosing aggregate and filtration media for drainage and water treatment applications.', 1, 12);
