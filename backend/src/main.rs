use axum::{Router, Json, extract::Query};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Deserialize)]
struct MusicQuery { era: Option<String>, country: Option<String> }

#[derive(Serialize)]
struct Track { id: String, title: String, artist: String, era: String, country: String, url: String }

#[tokio::main]
async fn main() {
    tracing_subscriber::fmt::init();
    let app = Router::new()
        .route("/", axum::routing::get(root))
        .route("/health", axum::routing::get(health))
        .route("/music", axum::routing::get(get_music))
        .layer(tower_http::cors::CorsLayer::permissive());
    let port = std::env::var("PORT").unwrap_or_else(|_| "3001".into());
    let listener = tokio::net::TcpListener::bind(format!("0.0.0.0:{}", port)).await.unwrap();
    tracing::info!("radiooooo backend running on :{}", port);
    axum::serve(listener, app).await.unwrap();
}

async fn root() -> Json<serde_json::Value> { Json(serde_json::json!({"service": "radiooooo", "status": "running"})) }
async fn health() -> Json<serde_json::Value> { Json(serde_json::json!({"status": "healthy"})) }

async fn get_music(Query(q): Query<MusicQuery>) -> Json<serde_json::Value> {
    let era = q.era.unwrap_or_else(|| "1950s".into());
    let country = q.country.unwrap_or_else(|| "US".into());
    let tracks = vec![
        Track { id: "1".into(), title: format!("Vintage {} Hit", era), artist: "Classic Artist".into(), era: era.clone(), country: country.clone(), url: format!("/audio/{}.mp3", era) },
        Track { id: "2".into(), title: format!("{} Era Song", era), artist: "Retro Singer".into(), era: era.clone(), country: country.clone(), url: format!("/audio/{}_{}.mp3", era, country) },
    ];
    Json(serde_json::json!({ "tracks": tracks, "era": era, "country": country }))
}
