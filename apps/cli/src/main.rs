use clap::{Parser, Subcommand};
use nadorya_rust_http_client::{ApiClient, ClientError, DEFAULT_API_URL};

#[derive(Parser)]
#[command(name = "nadorya", version, about = "NADORYA developer CLI")]
struct Args {
    #[arg(long, env = "NADORYA_API_URL", default_value = DEFAULT_API_URL, global = true)]
    api_url: String,
    #[command(subcommand)]
    command: Command,
}

#[derive(Subcommand)]
enum Command {
    /// Check API liveness.
    Health,
}

#[tokio::main]
async fn main() -> Result<(), ClientError> {
    let args = Args::parse();
    match args.command {
        Command::Health => {
            let response = ApiClient::new(&args.api_url)?.health().await?;
            println!("{}: {}", response.service, response.status);
        }
    }
    Ok(())
}
