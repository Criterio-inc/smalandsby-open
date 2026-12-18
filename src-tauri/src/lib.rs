// Smålandsby som app: ett tunt skal runt webbspelet i dist/.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
  tauri::Builder::default()
    .run(tauri::generate_context!())
    .expect("Smålandsby kunde inte starta");
}
