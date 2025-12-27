# 就活管理システム (Job Hunting Management System)

## 1. プロジェクト概要
本アプリは、就職活動における応募状況を効率的に管理するためのフルスタックWebアプリケーションです。ユーザーは応募ステータスやイベント日程（面接など）をリアルタイムで追跡し、活動記録をPDFレポートとして出力することが可能です。

## 2. 使用技術 (Tech Stack)
* **フロントエンド:** React.js (Hooks, Functional Components)
* **バックエンド:** Node.js, Express.js
* **データベース:** PostgreSQL
* **認証:** Express-Session, Bcrypt (パスワードハッシュ化)
* **ライブラリ:** Axios, jsPDF, html2canvas

## 3. 主な機能
* **セキュアな認証:** パスワードの暗号化を用いたユーザー登録およびログイン機能。
* **応募管理 (CRUD):** 応募情報の追加、閲覧、更新、削除。
* **リアルタイム統計:** 応募総数、面接数、内定数などの自動集計。
* **ライブ検索:** 企業名や職種による即時フィルタリング機能。
* **PDF出力:** 応募一覧をプロフェッショナルなレポート形式で保存。
* **モチベーション維持:** ログイン時に日本の名言（格言）をランダムに表示。

## 4. データベース構築 (PostgreSQL)
本プロジェクトを動作させるには、以下のSQLコマンドをPostgreSQLターミナルで実行し、スキーマを構築してください。

```sql
CREATE DATABASE job_tracker_db;

-- ユーザーテーブル
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL
);

-- 応募管理テーブル
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    company_name VARCHAR(100) NOT NULL,
    job_title VARCHAR(100),
    status VARCHAR(50),
    notes TEXT,
    event_date TIMESTAMP,
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);