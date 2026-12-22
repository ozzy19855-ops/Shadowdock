use serde::Serialize;
use sysinfo::System;

#[derive(Serialize)]
pub struct SystemSnapshot {
    pub cpu_percent: f32,
    pub memory_used_mb: u64,
    pub memory_total_mb: u64,
}

#[tauri::command]
pub fn get_system_snapshot() -> SystemSnapshot {
    let mut sys = System::new_all();
    sys.refresh_all();
    let cpu_percent = sys.global_cpu_usage();
    let memory_used_mb = sys.used_memory() / (1024 * 1024);
    let memory_total_mb = sys.total_memory() / (1024 * 1024);

    SystemSnapshot {
        cpu_percent,
        memory_used_mb,
        memory_total_mb,
    }
}
