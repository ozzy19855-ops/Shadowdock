mod commands;
mod taskbar;

use tauri::{LogicalPosition, LogicalSize, Manager, RunEvent};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let app = tauri::Builder::default()
        .setup(|app| {
            taskbar::set_taskbar_visible(false);

            if let Some(window) = app.get_webview_window("main") {
                if let Ok(Some(monitor)) = window.primary_monitor() {
                    let scale = monitor.scale_factor();
                    let screen_w = monitor.size().width as f64 / scale;
                    let screen_h = monitor.size().height as f64 / scale;
                    let dock_w = (screen_w - 48.0).min(1040.0);
                    let dock_h = 84.0;
                    let pos_x = (screen_w - dock_w) / 2.0;
                    let pos_y = screen_h - dock_h - 10.0;

                    let _ = window.set_size(LogicalSize::new(dock_w, dock_h));
                    let _ = window.set_position(LogicalPosition::new(pos_x, pos_y));
                }
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::get_system_snapshot,
            commands::toggle_windows_taskbar,
            commands::launch_app,
            commands::exit_shadowdock
        ])
        .build(tauri::generate_context!())
        .expect("error while building shadowdock");

    app.run(|_app_handle, event| {
        if matches!(event, RunEvent::Exit | RunEvent::ExitRequested { .. }) {
            taskbar::set_taskbar_visible(true);
        }
    });
}
