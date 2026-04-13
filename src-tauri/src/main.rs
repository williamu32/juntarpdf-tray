use tauri::Manager;
use tauri::tray::{
  TrayIconBuilder,
  TrayIconEvent,
  MouseButton,
  MouseButtonState,
};

fn main() {
  tauri::Builder::default()
    .plugin(tauri_plugin_shell::init())
    .plugin(tauri_plugin_dialog::init())
    .setup(|app| {
      TrayIconBuilder::new()
        .icon(app.default_window_icon().unwrap().clone())
        .on_tray_icon_event(|tray, event| {
          match event {
            TrayIconEvent::Click {
              button: MouseButton::Left,
              button_state: MouseButtonState::Up,
              position,
              ..
            } => {
              let app = tray.app_handle();

              if let Some(window) = app.get_webview_window("main") {
                if window.is_visible().unwrap_or(false) {
                  let _ = window.hide();
                } else {
                  let _ = window.set_position(tauri::Position::Physical(
                    tauri::PhysicalPosition {
                      x: position.x as i32 - 570,
                      y: position.y as i32 - 520,
                    },
                  ));
                  let _ = window.show();
                  let _ = window.set_focus();
                }
              }
            }
            _ => {}
          }
        })
        .build(app)?;

      Ok(())
    })
    .run(tauri::generate_context!())
    .expect("erro ao iniciar o app");
}