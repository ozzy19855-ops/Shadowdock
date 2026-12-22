use crate::taskbar::set_taskbar_visible;
use serde::Serialize;
use std::process::Command;
use std::sync::atomic::{AtomicBool, Ordering};
use sysinfo::System;
use tauri::AppHandle;

static TASKBAR_HIDDEN: AtomicBool = AtomicBool::new(true);

#[derive(Serialize)]
pub struct SystemSnapshot {
    pub cpu_percent: f32,
    pub memory_used_gb: f32,
    pub memory_total_gb: f32,
    pub taskbar_hidden: bool,
}

#[tauri::command]
pub fn get_system_snapshot() -> SystemSnapshot {
    let mut sys = System::new();
    sys.refresh_cpu_all();
    sys.refresh_memory();
    let cpu_percent = sys.global_cpu_usage();
    let memory_used_gb = sys.used_memory() as f32 / (1024.0 * 1024.0 * 1024.0);
    let memory_total_gb = sys.total_memory() as f32 / (1024.0 * 1024.0 * 1024.0);

    SystemSnapshot {
        cpu_percent,
        memory_used_gb,
        memory_total_gb,
        taskbar_hidden: TASKBAR_HIDDEN.load(Ordering::Relaxed),
    }
}

#[tauri::command]
pub fn toggle_windows_taskbar() -> bool {
    let currently_hidden = TASKBAR_HIDDEN.load(Ordering::Relaxed);
    let next_hidden = !currently_hidden;
    set_taskbar_visible(!next_hidden);
    TASKBAR_HIDDEN.store(next_hidden, Ordering::Relaxed);
    next_hidden
}

#[tauri::command]
pub fn launch_app(target: String) -> Result<(), String> {
    #[cfg(windows)]
    {
        match target.as_str() {
            "files" => Command::new("explorer").spawn(),
            "terminal" => Command::new("cmd").args(["/c", "start", "cmd"]).spawn(),
            "browser" => Command::new("cmd").args(["/c", "start", "https://"]).spawn(),
            "taskmgr" => Command::new("taskmgr").spawn(),
            "settings" => Command::new("cmd").args(["/c", "start", "ms-settings:"]).spawn(),
            "start" => Command::new("powershell")
                .args([
                    "-NoProfile",
                    "-WindowStyle",
                    "Hidden",
                    "-Command",
                    "(New-Object -ComObject WScript.Shell).SendKeys('^{ESC}')",
                ])
                .spawn(),
            _ => return Err(format!("Unknown app target: {target}")),
        }
        .map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn exit_shadowdock(app: AppHandle) {
    set_taskbar_visible(true);
    app.exit(0);
}
