import { Directive, ElementRef, OnDestroy } from "@angular/core";

/**
 * This directive filters out linebreaks on copy actions
 * on selections starting and ending within host element
 */
@Directive({
    selector: "[fclIgnoreLinebreaksOnCopy]",
    standalone: false,
})
export class IgnoreLinebreaksOnCopyDirective implements OnDestroy {
    private copyListener: (($event: ClipboardEvent) => void) | undefined;

    constructor(private hostElement: ElementRef) {
        this.copyListener = (event: ClipboardEvent) => {
            const selection = window.getSelection();
            if (selection !== null) {
                const startNode = selection.anchorNode;
                const endNode = selection.focusNode;

                if (
                    startNode !== null &&
                    endNode !== null &&
                    this.hostElement.nativeElement instanceof HTMLElement &&
                    this.hostElement.nativeElement.contains(startNode) &&
                    this.hostElement.nativeElement.contains(endNode)
                ) {
                    const oldValue = selection.toString();
                    const newValue = oldValue.replaceAll("\n", "");
                    event.preventDefault();
                    event.clipboardData?.setData("text/plain", newValue);
                }
            }
        };
        window.addEventListener("copy", this.copyListener);
    }

    // lifecycle hooks start

    ngOnDestroy(): void {
        if (this.copyListener !== undefined) {
            window.removeEventListener("copy", this.copyListener);
            this.copyListener = undefined;
        }
    }
    // lifecycle hooks end
}
