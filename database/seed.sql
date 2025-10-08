-- Seed data for Apartment Discount Aggregator
-- This script populates the database with test data

-- Insert districts
INSERT INTO districts (id, name, short_name, created_at, updated_at) VALUES
('dist_1', 'Северный административный округ', 'САО', NOW(), NOW()),
('dist_2', 'Южный административный округ', 'ЮАО', NOW(), NOW()),
('dist_3', 'Западный административный округ', 'ЗАО', NOW(), NOW()),
('dist_4', 'Восточный административный округ', 'ВАО', NOW(), NOW()),
('dist_5', 'Северо-Восточный административный округ', 'СВАО', NOW(), NOW()),
('dist_6', 'Северо-Западный административный округ', 'СЗАО', NOW(), NOW()),
('dist_7', 'Юго-Восточный административный округ', 'ЮВАО', NOW(), NOW()),
('dist_8', 'Юго-Западный административный округ', 'ЮЗАО', NOW(), NOW()),
('dist_9', 'Центральный административный округ', 'ЦАО', NOW(), NOW()),
('dist_10', 'Новомосковский административный округ', 'НАО', NOW(), NOW()),
('dist_11', 'Троицкий административный округ', 'ТАО', NOW(), NOW());

-- Insert developers
INSERT INTO developers (id, name, website, description, is_active, created_at, updated_at) VALUES
('dev_1', 'ПИК', 'https://www.pik.ru', 'Один из крупнейших застройщиков России', true, NOW(), NOW()),
('dev_2', 'ГК Самолет', 'https://www.samolet.ru', 'Современные жилые комплексы', true, NOW(), NOW()),
('dev_3', 'ГК А101', 'https://www.a101.ru', 'Развитие территорий', true, NOW(), NOW()),
('dev_4', 'ГК ФСК', 'https://www.fsk.ru', 'Федеральная строительная компания', true, NOW(), NOW()),
('dev_5', 'ГК ПИК-Комфорт', 'https://www.pik-komfort.ru', 'Комфортное жилье', true, NOW(), NOW()),
('dev_6', 'ГК Донстрой', 'https://www.donstroy.ru', 'Премиальное жилье', true, NOW(), NOW()),
('dev_7', 'ГК МИЦ', 'https://www.mic.ru', 'Московская инвестиционная компания', true, NOW(), NOW()),
('dev_8', 'ГК СУ-155', 'https://www.su155.ru', 'Строительная компания', true, NOW(), NOW());

-- Insert parsing sources
INSERT INTO parsing_sources (id, name, url, is_active, last_parsed, parse_count, error_count, config, developer_id, created_at, updated_at) VALUES
('src_1', 'ПИК - Новостройки', 'https://www.pik.ru/offers', true, NOW(), 0, 0, '{"selectors": {"apartment": ".apartment-card", "price": ".price", "area": ".area"}}', 'dev_1', NOW(), NOW()),
('src_2', 'Самолет - Каталог', 'https://www.samolet.ru/catalog', true, NOW(), 0, 0, '{"selectors": {"apartment": ".apartment-item", "price": ".price-value", "area": ".area-value"}}', 'dev_2', NOW(), NOW()),
('src_3', 'А101 - Предложения', 'https://www.a101.ru/offers', true, NOW(), 0, 0, '{"selectors": {"apartment": ".offer-card", "price": ".offer-price", "area": ".offer-area"}}', 'dev_3', NOW(), NOW());

-- Insert sample apartments
INSERT INTO apartments (id, complex_name, rooms, area, completion_year, price, is_new, is_active, developer_id, district_id, created_at, updated_at) VALUES
('apt_1', 'ЖК Солнечный', 2, 65.5, 2024, 12500000, true, true, 'dev_1', 'dist_1', NOW(), NOW()),
('apt_2', 'ЖК Солнечный', 3, 85.2, 2024, 16500000, true, true, 'dev_1', 'dist_1', NOW(), NOW()),
('apt_3', 'ЖК Парковый', 1, 45.8, 2025, 8500000, true, true, 'dev_2', 'dist_2', NOW(), NOW()),
('apt_4', 'ЖК Парковый', 2, 68.3, 2025, 12800000, false, true, 'dev_2', 'dist_2', NOW() - INTERVAL '5 days', NOW()),
('apt_5', 'ЖК Лесной', 3, 92.1, 2024, 18500000, false, true, 'dev_3', 'dist_3', NOW() - INTERVAL '3 days', NOW()),
('apt_6', 'ЖК Лесной', 4, 115.7, 2024, 22500000, true, true, 'dev_3', 'dist_3', NOW(), NOW()),
('apt_7', 'ЖК Центральный', 1, 38.5, 2025, 9500000, true, true, 'dev_4', 'dist_9', NOW(), NOW()),
('apt_8', 'ЖК Центральный', 2, 58.9, 2025, 14500000, false, true, 'dev_4', 'dist_9', NOW() - INTERVAL '7 days', NOW()),
('apt_9', 'ЖК Речной', 2, 72.4, 2024, 13800000, true, true, 'dev_5', 'dist_4', NOW(), NOW()),
('apt_10', 'ЖК Речной', 3, 88.6, 2024, 17200000, false, true, 'dev_5', 'dist_4', NOW() - INTERVAL '2 days', NOW());

-- Insert apartment sources
INSERT INTO apartment_sources (id, apartment_id, source_id, external_id, created_at) VALUES
('as_1', 'apt_1', 'src_1', 'pik_sunny_2room_1', NOW()),
('as_2', 'apt_2', 'src_1', 'pik_sunny_3room_1', NOW()),
('as_3', 'apt_3', 'src_2', 'samolet_park_1room_1', NOW()),
('as_4', 'apt_4', 'src_2', 'samolet_park_2room_1', NOW()),
('as_5', 'apt_5', 'src_3', 'a101_forest_3room_1', NOW()),
('as_6', 'apt_6', 'src_3', 'a101_forest_4room_1', NOW());

-- Insert system settings
INSERT INTO system_settings (id, key, value, type, created_at, updated_at) VALUES
('set_1', 'parsing_enabled', 'true', 'boolean', NOW(), NOW()),
('set_2', 'parsing_interval_hours', '6', 'number', NOW(), NOW()),
('set_3', 'max_apartments_per_source', '1000', 'number', NOW(), NOW()),
('set_4', 'new_apartment_threshold_hours', '24', 'number', NOW(), NOW()),
('set_5', 'email_notifications_enabled', 'true', 'boolean', NOW(), NOW()),
('set_6', 'maintenance_mode', 'false', 'boolean', NOW(), NOW());
