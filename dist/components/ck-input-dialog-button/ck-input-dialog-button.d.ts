export declare function resetOpenFormFunction(): void;
declare global {
    interface Window {
        openForm?: (targetId: string) => void;
    }
}
export declare class CkInputDialogButton extends HTMLElement {
    static get observedAttributes(): string[];
    private shadow;
    private button;
    constructor();
    connectedCallback(): void;
    attributeChangedCallback(): void;
    private handleClick;
    private updateButton;
    private ensureOpenFormFunction;
    get targetId(): string | null;
    set targetId(value: string | null);
    get disabled(): boolean;
    set disabled(value: boolean);
    click(): void;
}
