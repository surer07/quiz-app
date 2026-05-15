--sudo -u postgres psql

CREATE DATABASE quizgame;

CREATE TABLE quizzes(
    quiz_id SERIAL PRIMARY KEY,
    problem TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE options (
    option_id SERIAL PRIMARY KEY,
    quiz_id INT REFERENCES quizzes(quiz_id) ON DELETE CASCADE,
    option_text VARCHAR(255) NOT NULL,
    is_correct BOOLEAN DEFAULT FALSE NOT NULL
);

CREATE TABLE user_progress (
    progress_id SERIAL PRIMARY KEY,
    user_id VARCHAR(24) NOT NULL,
    quiz_id INT REFERENCES quizzes(quiz_id) ON DELETE CASCADE,
    is_answered_correctly BOOLEAN NOT NULL,
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, quiz_id)
);