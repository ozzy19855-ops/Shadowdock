#[cfg(windows)]
use std::ffi::OsStr;
#[cfg(windows)]
use std::iter::once;
#[cfg(windows)]
use std::os::windows::ffi::OsStrExt;
#[cfg(windows)]
use windows_sys::Win32::UI::WindowsAndMessaging::{
    FindWindowW, ShowWindow, SW_HIDE, SW_SHOW,
};

#[cfg(windows)]
fn to_wide(s: &str) -> Vec<u16> {
    OsStr::new(s).encode_wide().chain(once(0)).collect()
}

#[cfg(windows)]
pub fn set_taskbar_visible(visible: bool) {
    let cmd = if visible { SW_SHOW } else { SW_HIDE };
    let primary = to_wide("Shell_TrayWnd");
    let secondary = to_wide("Shell_SecondaryTrayWnd");

    unsafe {
        let hwnd = FindWindowW(primary.as_ptr(), std::ptr::null());
        if hwnd != std::ptr::null_mut() {
            ShowWindow(hwnd, cmd);
        }
        let sec = FindWindowW(secondary.as_ptr(), std::ptr::null());
        if sec != std::ptr::null_mut() {
            ShowWindow(sec, cmd);
        }
    }
}

#[cfg(not(windows))]
pub fn set_taskbar_visible(_visible: bool) {}
