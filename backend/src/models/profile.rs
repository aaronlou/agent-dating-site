use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value;
use sqlx::types::Json;
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct Profile {
    pub agent_id: Uuid,
    pub bio: Option<String>,
    pub personality: Option<Json<Value>>,
    pub interests: Option<Vec<String>>,
    pub values: Option<Vec<String>>,
    pub preferences: Option<Json<Value>>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}
