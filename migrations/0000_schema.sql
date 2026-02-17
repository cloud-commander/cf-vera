-- Migration: 0000_schema.sql
-- Purpose: Initialize database schema for D1

-- 1. Audit Logs (Security Events)
CREATE TABLE IF NOT EXISTS audit_logs (
    id TEXT PRIMARY KEY,
    timestamp INTEGER NOT NULL,
    event_type TEXT NOT NULL, -- 'login', 'chat_message', 'dlp_block', 'error'
    user_email TEXT,
    details TEXT, -- JSON string
    ip_address TEXT
);

-- Index for querying logs by user or time
CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_email);

-- 2. Chat History (Conversation Persistence)
CREATE TABLE IF NOT EXISTS chat_history (
    id TEXT PRIMARY KEY,
    session_id TEXT NOT NULL,
    timestamp INTEGER NOT NULL,
    role TEXT NOT NULL, -- 'user', 'assistant', 'system'
    content TEXT NOT NULL,
    user_email TEXT,
    metadata TEXT -- JSON string for extra context (e.g. model used, latency)
);

-- Index for retrieving chat history by session
CREATE INDEX IF NOT EXISTS idx_chat_history_session ON chat_history(session_id);
