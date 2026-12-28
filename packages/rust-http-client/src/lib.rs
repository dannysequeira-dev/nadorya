use nadorya_rust_contracts::HealthResponse;
use reqwest::{Client, Url};
use std::{error::Error, io, time::Duration};

pub const DEFAULT_API_URL: &str = "http://127.0.0.1:8080";
pub type ClientError = Box<dyn Error + Send + Sync>;

pub struct ApiClient {
    client: Client,
    base_url: Url,
}

impl ApiClient {
    pub fn new(base_url: &str) -> Result<Self, ClientError> {
        let base_url = Url::parse(base_url)?;
        if !matches!(base_url.scheme(), "http" | "https")
            || base_url.host_str().is_none()
            || !base_url.username().is_empty()
            || base_url.password().is_some()
            || base_url.query().is_some()
            || base_url.fragment().is_some()
            || base_url.path() != "/"
        {
            return Err(io::Error::new(
                io::ErrorKind::InvalidInput,
                "API base URL must be an HTTP(S) origin without credentials",
            )
            .into());
        }
        let client = Client::builder()
            .no_proxy()
            .timeout(Duration::from_secs(5))
            .redirect(reqwest::redirect::Policy::none())
            .build()?;
        Ok(Self { client, base_url })
    }

    pub async fn health(&self) -> Result<HealthResponse, ClientError> {
        let response = self
            .client
            .get(self.base_url.join("/health/live")?)
            .send()
            .await?;
        if !response.status().is_success() {
            return Err(io::Error::other(format!(
                "API liveness returned HTTP {}",
                response.status()
            ))
            .into());
        }
        let payload = response.json::<HealthResponse>().await?;
        if !payload.is_live() {
            return Err(io::Error::other("Unexpected API liveness response").into());
        }
        Ok(payload)
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn validate_origin() {
        assert!(ApiClient::new(DEFAULT_API_URL).is_ok());
        for bad in [
            "file:///tmp/a",
            "http://user:pass@localhost",
            "http://localhost/path",
            "https://example.com/?q=1",
        ] {
            assert!(ApiClient::new(bad).is_err());
        }
    }
}
