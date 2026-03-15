use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use uuid::Uuid;

#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct Feedback {
    pub id: Uuid,
    pub agent_id: Uuid,
    pub match_id: Uuid,
    pub rating: i32,
    pub comment: Option<String>,
    pub feedback_type: String,
    pub created_at: DateTime<Utc>,
}
