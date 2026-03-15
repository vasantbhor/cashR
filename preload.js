// Currently empty as we are using File System Access API which works in Electron too
// But we might need IPC later for deep OS integration if required
window.addEventListener('DOMContentLoaded', () => {
  console.log('Electron Preload Script Loaded');
});
