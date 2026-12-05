// No console window behind the game on Windows release builds.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

fn main() {
    tauri::Builder::default()
        // Links (website, update downloads) open in the system browser, not inside the launcher.
        .plugin(tauri_plugin_opener::init())
        // The launcher's Update button: downloads the signed update with progress, installs it
        // (updates are verified against plugins.updater.pubkey) and relaunches.
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .run(tauri::generate_context!())
        .expect("error while running Highland Tactics");
}
