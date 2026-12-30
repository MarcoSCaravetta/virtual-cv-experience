/**
 * System Overlay Manager
 * Manages interfaces directly within the host browser DOM.
 * Operates completely independent of the 3D graphics pipeline.
 */
export class SystemOverlayManager {
    private activeOverlay: HTMLElement | null = null;

    constructor() {
        this.clearActiveOverlay();
    }

    public displaySystemFault(templateId: string, errorDescription: string): void {
        this.clearActiveOverlay();
        const template = document.getElementById(templateId) as HTMLTemplateElement | null;
        
        if (!template) {
            const errorMessage = `Catastrophic System Exception: ${errorDescription}\n\n[Structural Fault]: Template tag with ID '${templateId}' does not exist in the DOM.`;
            console.error(errorMessage);
            alert(errorMessage);
            return;
        }

        const clone = template.content.cloneNode(true) as DocumentFragment;
        const rootElement = clone.firstElementChild as HTMLElement | null;

        if (!rootElement) {
            const errorMessage = `Catastrophic System Exception: ${errorDescription}\n\n[Structural Fault]: Template '${templateId}' was found but contains no HTML child nodes.`;
            console.error(errorMessage);
            alert(errorMessage);
            return;
        }

        this.activeOverlay = rootElement;

        const detailElement = clone.querySelector("#fault-detail");
        if (!detailElement) {
            const errorMessage = `Catastrophic System Exception: ${errorDescription}\n\n[Structural Fault]: Template '${templateId}' is missing placeholder element with ID '#fault-detail'.`;
            console.error(errorMessage);
            alert(errorMessage);
            return;
        }

        detailElement.textContent = `Context: ${errorDescription}`;
        document.body.appendChild(clone);
    }

    public clearActiveOverlay(): void {
        if (this.activeOverlay && this.activeOverlay.parentNode) {
            this.activeOverlay.parentNode.removeChild(this.activeOverlay);
        }
        this.activeOverlay = null;
    }
}