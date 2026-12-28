use serde::{Deserialize, Serialize};

/// Transport DTO; not a business-domain entity.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct HealthResponse {
    pub service: String,
    pub status: String,
}

impl HealthResponse {
    pub fn is_live(&self) -> bool {
        self.service == "nadorya-api" && self.status == "ok"
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn canonical_fixture_is_live() {
        let payload: HealthResponse =
            serde_json::from_str(include_str!("../../contracts/fixtures/health-live.json"))
                .unwrap();
        assert!(payload.is_live());
    }
}
