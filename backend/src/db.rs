use anyhow::Result;
use sqlx::postgres::PgPoolOptions;

/// Shared PostgreSQL connection pool (sqlx)
pub type PgPool = sqlx::PgPool;

/// Create and return a connection pool
pub async fn create_pool(database_url: &str) -> Result<PgPool> {
    let pool = PgPoolOptions::new()
        .max_connections(20)
        .connect(database_url)
        .await?;
    Ok(pool)
}
