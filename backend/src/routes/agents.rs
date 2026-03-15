use axum::{
    extract::{Path, State},
    response::IntoResponse,
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use uuid::Uuid;
use chrono::Utc;

use crate::db::PgPool;
use crate::error::AppError;
use crate::models::agent::Agent;

/// Create the Agent router
pub fn create_router() -> Router<PgPool> {
    Router::new()
        .route("/register", post(register_agent))
        .route("/:id", get(get_agent))
}

/// Request payload for Agent registration
#[derive(Debug, Deserialize)]
pub struct RegisterRequest {
    pub public_key: String,
    pub owner_hash: String,
}

/// Response payload for Agent registration
#[derive(Debug, Serialize)]
pub struct RegisterResponse {
    pub agent_id: Uuid,
    pub status: String,
}

/// POST /api/v1/agents/register
///
/// Register a new Agent by providing an Ed25519 public key and owner hash.
/// Public keys must be unique; duplicate registration returns 401.
pub async fn register_agent(
    State(pool): State<PgPool>,
    Json(req): Json<RegisterRequest>,
) -> Result<impl IntoResponse, AppError> {
    let agent_id = Uuid::new_v4();

    // Reject duplicate public keys
    let existing: Option<(Uuid,)> = sqlx::query_as(
        "SELECT id FROM agents WHERE public_key = $1"
    )
    .bind(&req.public_key)
    .fetch_optional(&pool)
    .await?;

    if existing.is_some() {
        return Err(AppError::Auth("Public key already registered".to_string()));
    }

    let now = Utc::now();
    sqlx::query(
        "INSERT INTO agents (id, public_key, owner_hash, status, created_at, updated_at)
         VALUES ($1, $2, $3, 'active', $4, $5)"
    )
    .bind(agent_id)
    .bind(&req.public_key)
    .bind(&req.owner_hash)
    .bind(now)
    .bind(now)
    .execute(&pool)
    .await?;

    Ok(Json(RegisterResponse {
        agent_id,
        status: "active".to_string(),
    }))
}

/// GET /api/v1/agents/:id
///
/// Retrieve an Agent's public profile by UUID.
pub async fn get_agent(
    State(pool): State<PgPool>,
    Path(id): Path<Uuid>,
) -> Result<impl IntoResponse, AppError> {
    let agent: Agent = sqlx::query_as(
        "SELECT id, public_key, owner_hash, status, created_at, updated_at
         FROM agents WHERE id = $1"
    )
    .bind(id)
    .fetch_optional(&pool)
    .await?
    .ok_or(AppError::NotFound("Agent not found".to_string()))?;

    Ok(Json(agent))
}
