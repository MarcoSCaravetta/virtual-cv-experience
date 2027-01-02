import './styles/index.css';
import { App } from './core/App';
import { SystemOverlayManager } from './platform/SystemOverlayManager';

/**
 * Main Application Bootstrapper
 * coodrinates the web-lifecycle landing phase with the 3D graphics engine intialization
 */
window.addEventListener('DOMContentLoaded', async (): Promise<void> => {
  try {
    const app = await App.create();
    console.log("Engine initialized successfuly") // TODO: standard and concise logs
    app.test(); // TODO: temp
  }
  catch (bootError) {
    console.error("System Failure: Critical exception caught during application boot:", bootError);
    
    const overlayManager = new SystemOverlayManager();
    const errorMessage = bootError instanceof Error ? bootError.message : "WASM Allocation Failure";

    overlayManager.displaySystemFault("fault-template", errorMessage);
  }
});
