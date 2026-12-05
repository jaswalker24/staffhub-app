-- FIXME: this migration was only half applied on staging
CREATE TABLE IF NOT EXISTS audit_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  actor VARCHAR(180),
  action VARCHAR(80),
  detail TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- leftover from the old php app
-- CREATE TABLE staff_old (...);
