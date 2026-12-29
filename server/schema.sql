
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE glucose_readings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    reading_date DATE NOT NULL,
    slot VARCHAR(30) NOT NULL,
    glucose_level INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT valid_glucose CHECK (glucose_level BETWEEN 40 AND 600),

    CONSTRAINT valid_slot CHECK (
        slot IN ('Morning fasting', 'After breakfast', 'After lunch', 'After dinner')
    ),

    CONSTRAINT unique_daily_slot UNIQUE (user_id, reading_date, slot)
);
