use axum::{
    extract::{Request, State},
    http::{HeaderMap, StatusCode},
    middleware::Next,
    response::Response,
};
use ed25519_dalek::{Verifier, VerifyingKey};
use std::sync::Arc;
use base64::{Engine as _, engine::general_purpose::STANDARD};
use crate::db::PgPool;

/// Application state shared across handlers
#[derive(Clone)]
pub struct AppState {
    pub db: PgPool,
}

/// Agent authentication middleware using Ed25519 signature verification
///
/// Expected request headers:
///   X-Agent-ID        : UUID of the agent
///   X-Agent-Signature : base64(ed25519_sign(secret_key, message))
///
/// The message that must be signed is currently a fixed placeholder;
/// in production it should be a request-specific payload (e.g. SHA-256 of body).
pub async fn agent_auth_middleware(
    State(state): State<Arc<AppState>>,
    headers: HeaderMap,
    mut request: Request,
    next: Next,
) -> Result<Response, StatusCode> {
    // 1. Extract Agent ID and signature from headers
    let agent_id = headers
        .get("X-Agent-ID")
        .and_then(|v| v.to_str().ok())
        .ok_or(StatusCode::UNAUTHORIZED)?;

    let signature_b64 = headers
        .get("X-Agent-Signature")
        .and_then(|v| v.to_str().ok())
        .ok_or(StatusCode::UNAUTHORIZED)?;

    // 2. Fetch agent's public key from database
    let agent_uuid = uuid::Uuid::parse_str(agent_id)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    let row = sqlx::query_as::<_, (uuid::Uuid, String)>(
        "SELECT id, public_key FROM agents WHERE id = $1 AND status = 'active'"
    )
    .bind(agent_uuid)
    .fetch_optional(&state.db)
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?
    .ok_or(StatusCode::UNAUTHORIZED)?;

    let (agent_db_id, public_key_b64) = row;

    // 3. Decode and reconstruct the public key
    let pk_bytes = STANDARD.decode(&public_key_b64)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;
    let pk_arr: [u8; 32] = pk_bytes.try_into()
        .map_err(|_| StatusCode::UNAUTHORIZED)?;
    let verifying_key = VerifyingKey::from_bytes(&pk_arr)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    // 4. Decode signature
    let sig_bytes = STANDARD.decode(signature_b64)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;
    let signature = ed25519_dalek::Signature::from_slice(&sig_bytes)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    // 5. Verify signature
    // TODO: Replace with real request-derived message (e.g. SHA-256 of body + path + timestamp)
    let message = b"placeholder";
    verifying_key
        .verify(message, &signature)
        .map_err(|_| StatusCode::UNAUTHORIZED)?;

    // 6. Inject authenticated agent ID into request extensions
    request.extensions_mut().insert(agent_db_id.to_string());

    Ok(next.run(request).await)
}
