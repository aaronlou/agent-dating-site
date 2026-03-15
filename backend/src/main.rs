mod config;
mod db;
mod error;
mod middleware;
mod models;
mod repositories;
mod routes;
mod services;
mod utils;

use axum::{routing::get, Router};
use config::AppConfig;
use db::create_pool;
use middleware::AppState;
use std::sync::Arc;
use tokio::net::TcpListener;
use tower_http::cors::CorsLayer;
use tracing_subscriber::{layer::SubscriberExt, util::SubscriberInitExt};

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // 初始化结构化日志
    tracing_subscriber::registry()
        .with(
            tracing_subscriber::EnvFilter::try_from_default_env()
                .unwrap_or_else(|_| "agent_dating_backend=debug,tower_http=debug,axum=trace".into()),
        )
        .with(tracing_subscriber::fmt::layer())
        .init();

    // 加载环境变量配置
    let config = AppConfig::from_env()?;
    tracing::info!("Configuration loaded");

    // 建立数据库连接池
    let pool = create_pool(&config.database_url).await?;
    tracing::info!("Database pool created");

    // 构建共享状态
    let _app_state = Arc::new(AppState { db: pool.clone() });

    // 路由注册
    let app = Router::new()
        .route("/health", get(health_check))
        .nest("/api/v1/agents", routes::agents::create_router())
        .layer(CorsLayer::permissive())
        .with_state(pool);

    // 启动服务器
    let addr = format!("{}:{}", config.host, config.port);
    let listener = TcpListener::bind(&addr).await?;
    tracing::info!("Server listening on {}", addr);

    axum::serve(listener, app).await?;
    Ok(())
}

async fn health_check() -> &'static str {
    "OK"
}
