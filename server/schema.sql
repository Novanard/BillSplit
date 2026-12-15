-- Run once in an empty database.
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE apartments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(80) NOT NULL,
    address VARCHAR(150) NOT NULL,
    invite_code CHAR(8) NOT NULL UNIQUE,
    created_by INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
);

CREATE TABLE members (
    id INT AUTO_INCREMENT PRIMARY KEY,
    apartment_id INT NOT NULL,
    user_id INT NOT NULL,
    role ENUM('admin', 'member') NOT NULL DEFAULT 'member',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    joined_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (apartment_id, user_id),
    -- Expenses and settlements use this pair to check apartment membership.
    UNIQUE (apartment_id, id),
    INDEX (user_id, is_active),
    FOREIGN KEY (apartment_id) REFERENCES apartments(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    apartment_id INT NOT NULL,
    paid_by INT NOT NULL,
    title VARCHAR(100) NOT NULL,
    category VARCHAR(30) NOT NULL,
    amount_agorot INT NOT NULL CHECK (amount_agorot > 0),
    split_type ENUM('equal', 'percent') NOT NULL,
    expense_date DATE NOT NULL,
    is_recurring BOOLEAN NOT NULL DEFAULT FALSE,
    recurrence_day TINYINT NULL CHECK (recurrence_day BETWEEN 1 AND 31),
    last_generated_month CHAR(7) NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX (apartment_id, expense_date),
    FOREIGN KEY (apartment_id) REFERENCES apartments(id),
    FOREIGN KEY (apartment_id, paid_by) REFERENCES members(apartment_id, id)
);

CREATE TABLE expense_shares (
    id INT AUTO_INCREMENT PRIMARY KEY,
    expense_id INT NOT NULL,
    member_id INT NOT NULL,
    share_agorot INT NOT NULL CHECK (share_agorot >= 0),
    percent DECIMAL(5,2) NULL CHECK (percent BETWEEN 0 AND 100),
    UNIQUE (expense_id, member_id),
    FOREIGN KEY (expense_id) REFERENCES expenses(id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES members(id)
);

CREATE TABLE settlements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    apartment_id INT NOT NULL,
    from_member INT NOT NULL,
    to_member INT NOT NULL,
    amount_agorot INT NOT NULL CHECK (amount_agorot > 0),
    period CHAR(7) NOT NULL,
    status ENUM('pending', 'paid') NOT NULL DEFAULT 'pending',
    paid_at DATETIME NULL,
    CHECK (from_member <> to_member),
    INDEX (apartment_id, period, status),
    FOREIGN KEY (apartment_id) REFERENCES apartments(id),
    FOREIGN KEY (apartment_id, from_member) REFERENCES members(apartment_id, id),
    FOREIGN KEY (apartment_id, to_member) REFERENCES members(apartment_id, id)
);

CREATE TABLE chores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    apartment_id INT NOT NULL,
    name VARCHAR(60) NOT NULL,
    rotation_order INT NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (apartment_id, rotation_order),
    FOREIGN KEY (apartment_id) REFERENCES apartments(id)
);

CREATE TABLE chore_completions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    chore_id INT NOT NULL,
    member_id INT NOT NULL,
    week_start DATE NOT NULL,
    done_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (chore_id, week_start),
    FOREIGN KEY (chore_id) REFERENCES chores(id) ON DELETE CASCADE,
    FOREIGN KEY (member_id) REFERENCES members(id)
);

-- Sample data
START TRANSACTION;

-- All three demo users have the password Roommates!2026.
SET @hash = '$2b$12$iW8QkVyiSz.9rt4vsPb9DeCf1TUvBH7BrMNR.rnV80.He8ThzpeiO';

INSERT INTO users (id, name, email, password_hash) VALUES
    (1, 'Dani', 'dani@example.com', @hash),
    (2, 'Shira', 'shira@example.com', @hash),
    (3, 'Omer', 'omer@example.com', @hash);

INSERT INTO apartments (id, name, address, invite_code, created_by) VALUES
    (1, 'The Flat', '12 Dizengoff', 'FLAT2026', 1);

INSERT INTO members (id, apartment_id, user_id, role) VALUES
    (1, 1, 1, 'admin'),
    (2, 1, 2, 'member'),
    (3, 1, 3, 'member');

-- Dani paid 100 shekels. The lowest member ID gets the extra agora.
INSERT INTO expenses (id, apartment_id, paid_by, title, category, amount_agorot, split_type, expense_date) VALUES
    (1, 1, 1, 'Groceries', 'Food', 10000, 'equal', '2026-11-25');

INSERT INTO expense_shares (expense_id, member_id, share_agorot) VALUES
    (1, 1, 3334),
    (1, 2, 3333),
    (1, 3, 3333);

INSERT INTO settlements (apartment_id, from_member, to_member, amount_agorot, period, status, paid_at) VALUES
    (1, 2, 1, 3333, '2026-11', 'paid', '2026-12-01 10:00:00'),
    (1, 3, 1, 3333, '2026-11', 'pending', NULL);

INSERT INTO chores (id, apartment_id, name, rotation_order) VALUES
    (1, 1, 'Clean the kitchen', 0),
    (2, 1, 'Take out recycling', 1);

INSERT INTO chore_completions (chore_id, member_id, week_start) VALUES
    (1, 1, '2026-12-13');

COMMIT;
