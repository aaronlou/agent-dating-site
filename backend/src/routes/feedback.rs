// Feedback routes module
// This will be implemented in future tasks

use axum::{Json, Router};
use serde_json::Value;

pub fn routes() -> Router {
    Router::new()
        .route("/feedback", axum::routing::post(submit_feedback))
        .route("/feedback/:id", axum::routing::get(get_feedback))
}

async fn submit_feedback() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn get_feedback() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}
