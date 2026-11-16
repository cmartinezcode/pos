-- =========================================================
-- MOSTRADOR · datos iniciales
-- Catálogo real publicado en https://centraldetornillos.com.co
-- Generado: 2026-11-16
-- Aplicar después de 0001_init.sql
-- =========================================================

-- Configuración del negocio
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_name', '"Distribuidora Central de Tornillos"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_doc', '"1054566880-1"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_address', '""');
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_city', '"La Dorada, Caldas"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_phone', '"3147713179"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('store_footer', '"¡Gracias por su compra!"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('receipt_note', '"Documento no fiscal. No válido como factura electrónica."');
INSERT OR REPLACE INTO settings (key, value) VALUES ('currency', '"$"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('locale', '"es-CO"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('doc_title', '"TICKET DE VENTA"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('quote_title', '"COTIZACIÓN"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('ticket_prefix', '"T-"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('ticket_pad', '6');
INSERT OR REPLACE INTO settings (key, value) VALUES ('quote_prefix', '"COT-"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('quote_pad', '6');
INSERT OR REPLACE INTO settings (key, value) VALUES ('quote_valid_days', '15');
INSERT OR REPLACE INTO settings (key, value) VALUES ('default_tax_rate', '19');
INSERT OR REPLACE INTO settings (key, value) VALUES ('prices_include_tax', 'true');
INSERT OR REPLACE INTO settings (key, value) VALUES ('print_method', '"browser"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('print_device', '"/dev/usb/lp0"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('print_host', '""');
INSERT OR REPLACE INTO settings (key, value) VALUES ('print_port', '9100');
INSERT OR REPLACE INTO settings (key, value) VALUES ('print_cols', '42');
INSERT OR REPLACE INTO settings (key, value) VALUES ('cut_paper', 'true');
INSERT OR REPLACE INTO settings (key, value) VALUES ('auto_print', 'true');
INSERT OR REPLACE INTO settings (key, value) VALUES ('allow_negative_stock', 'false');
INSERT OR REPLACE INTO settings (key, value) VALUES ('accent', '"central"');
INSERT OR REPLACE INTO settings (key, value) VALUES ('scanlines', 'false');

-- Unidades
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (1, 'Unidad', 'UND', 0, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (2, 'Caja', 'CAJA', 0, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (3, 'Metro', 'METRO', 2, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (4, 'Kilogramo', 'KG', 2, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (5, 'Libra', 'LIBRA', 2, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (6, 'Galón', 'GAL', 2, 1);
INSERT OR REPLACE INTO units (id, name, abbr, decimals, active) VALUES (7, 'Par', 'PAR', 0, 1);

-- Categorías del catálogo web
INSERT OR REPLACE INTO categories (id, name, parent_id, sort, active, created_at) VALUES (1, 'Cubiertas', NULL, 1, 1, datetime('now'));
INSERT OR REPLACE INTO categories (id, name, parent_id, sort, active, created_at) VALUES (2, 'Drywall', NULL, 2, 1, datetime('now'));
INSERT OR REPLACE INTO categories (id, name, parent_id, sort, active, created_at) VALUES (3, 'Tornillos estructurales', NULL, 3, 1, datetime('now'));

-- Productos (stock y precios en cero hasta la carga inicial)
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (1, 'DRY-06X1', '', 'Tornillo drywall ASTM C-1002 rosca fina #6 × 1"', 'tornillo drywall astm c-1002 rosca fina #6 × 1" dry-06x1 #6 × 1" acero al carbono drywall und', 2, 1, '#6 × 1"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (2, 'TRA-08X12', '', 'Tornillo truss ASME B18.6.4 punta aguja #8 × 1/2"', 'tornillo truss asme b18.6.4 punta aguja #8 × 1/2" tra-08x12 #8 × 1/2" acero al carbono tornillos estructurales und', 3, 1, '#8 × 1/2"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (3, 'FRA-07X716', '', 'Tornillo framing ASME B18.6.4 punta aguja #7 × 7/16"', 'tornillo framing asme b18.6.4 punta aguja #7 × 7/16" fra-07x716 #7 × 7/16" acero al carbono tornillos estructurales und', 3, 1, '#7 × 7/16"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (4, 'TRB-08X12', '', 'Tornillo truss ASME B18.6.4 punta broca #8 × 1/2"', 'tornillo truss asme b18.6.4 punta broca #8 × 1/2" trb-08x12 #8 × 1/2" acero al carbono tornillos estructurales und', 3, 1, '#8 × 1/2"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (5, 'FLA-10X1', '', 'Tornillo flange SAE J78 con neopreno #10 × 1"', 'tornillo flange sae j78 con neopreno #10 × 1" fla-10x1 #10 × 1" acero al carbono cubiertas und', 1, 1, '#10 × 1"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (6, 'FLA-10X112', '', 'Tornillo flange SAE J78 con neopreno #10 × 1 1/2"', 'tornillo flange sae j78 con neopreno #10 × 1 1/2" fla-10x112 #10 × 1 1/2" acero al carbono cubiertas und', 1, 1, '#10 × 1 1/2"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (7, 'FLA-10X2', '', 'Tornillo flange SAE J78 con neopreno #10 × 2"', 'tornillo flange sae j78 con neopreno #10 × 2" fla-10x2 #10 × 2" acero al carbono cubiertas und', 1, 1, '#10 × 2"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);
INSERT OR REPLACE INTO products (id, sku, barcode, name, search_text, category_id, unit_id, measure, material, brand, cost_price, sale_price, wholesale_price, stock, min_stock, location, tax_rate, active, created_at, updated_at) VALUES (8, 'FLA-12X3', '', 'Tornillo flange SAE J78 con neopreno #12 × 3"', 'tornillo flange sae j78 con neopreno #12 × 3" fla-12x3 #12 × 3" acero al carbono cubiertas und', 1, 1, '#12 × 3"', 'Acero al carbono', '', 0, 0, 0, 0, 0, '', 19, 1, datetime('now'), NULL);

-- Presentaciones comerciales
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (1, 1, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (2, 1, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (3, 2, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (4, 2, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (5, 3, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (6, 3, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (7, 4, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (8, 4, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (9, 5, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (10, 5, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (11, 6, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (12, 6, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (13, 7, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (14, 7, 'Caja x 1000', 1000, 0, '', 1);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (15, 8, 'Caja x 100', 100, 0, '', 0);
INSERT OR REPLACE INTO presentations (id, product_id, label, qty, price, barcode, sort) VALUES (16, 8, 'Caja x 1000', 1000, 0, '', 1);

-- Contadores
INSERT OR REPLACE INTO counters (name, value) VALUES ('product', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_categories', 3);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_customers', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_presentations', 16);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_products', 8);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_quote_items', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_quotes', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_sale_items', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_sales', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_stock_movements', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_units', 7);
INSERT OR REPLACE INTO counters (name, value) VALUES ('ticket', 0);
