export declare class CkInputDialog extends HTMLElement {
    static get observedAttributes(): string[];
    private shadow;
    private dialog;
    private form;
    private confirmBtn;
    private cancelBtn;
    private summary;
    private titleEl;
    private subEl;
    constructor();
    connectedCallback(): void;
    attributeChangedCallback(name: string, _old: string, val: string): void;
    show(): void;
    showModal(): void;
    close(): void;
    get values(): {
        [k: string]: FormDataEntryValue;
    };
    get clearOnConfirm(): boolean | string | number;
    set clearOnConfirm(v: boolean | string | number);
    private shouldClearOnConfirm;
    private updateElementIds;
    private handleConfirm;
    private validate;
    private getSlottedControls;
    private setFieldError;
    private clearFieldError;
    private findFieldErrorHolder;
    private buildSummary;
    private getLabelFor;
    private focusFirst;
    private resetErrors;
}
