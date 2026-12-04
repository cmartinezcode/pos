-- Limpieza operativa de Mostrador.
--
-- Conserva productos, precios, categorías, unidades, presentaciones y
-- configuración. Borra el historial de ventas, cotizaciones, clientes y
-- movimientos de stock, reinicia los contadores de folios y deja el stock en
-- cero para la carga inicial de cantidades desde el POS.
--
-- Uso (sobre una base ya respaldada):
--   node node_modules/wrangler/wrangler-dist/cli.js d1 export mostrador --remote \
--     --output respaldo-$(date +%Y%m%d).sql
--   node node_modules/wrangler/wrangler-dist/cli.js d1 execute mostrador --remote \
--     --file scripts/clean-operational.sql
--
-- NO ejecutar si se quieren conservar ventas, cotizaciones o kardex.

DELETE FROM sale_items;
DELETE FROM sales;
DELETE FROM quote_items;
DELETE FROM quotes;
DELETE FROM stock_movements;
DELETE FROM customers;

UPDATE products SET stock = 0, updated_at = datetime('now');

DELETE FROM sqlite_sequence
 WHERE name IN ('sales', 'sale_items', 'quotes', 'quote_items', 'customers', 'stock_movements');

INSERT OR REPLACE INTO counters (name, value) VALUES ('ticket', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('quote', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_sales', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_sale_items', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_quotes', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_quote_items', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_customers', 0);
INSERT OR REPLACE INTO counters (name, value) VALUES ('seq_stock_movements', 0);
