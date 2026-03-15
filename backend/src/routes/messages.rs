// Messages routes module
// This will be implemented in future tasks

use axum::{Json, Router};
use serde_json::Value;

pub fn routes() -> Router {
    Router::new()
        .route("/messages", axum::routing::get(get_messages).post(send_message))
        .route("/messages/:id", axum::routing::get(get_message))
        .route("/messages/conversations/:conversation_id", axum::routing::get(get_conversation_messages))
}

async fn get_messages() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn send_message() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn get_message() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}

async fn get_conversation_messages() -> Json<Value> {
    Json(serde_json::json!({"message": "Not implemented yet"}))
}
