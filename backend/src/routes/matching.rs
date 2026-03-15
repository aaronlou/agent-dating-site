// Matching routes module
// This will be implemented in future tasks

use axum::{Json, Router};
use serde_json::Value;

pub fn routes() -> Router {
    Router::new()
        .route("/matching/request", axum::routing::post(request_match))
        .route("/matching/response", axum::routing::post(respond_to_match))
        .route("/matching/:id", axum::routing::get(get_match))
}

async fn request_match() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn respond_to_match() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn get_match() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}
