import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
type Position = 'left' | 'right' | 'top' | 'bottom';
type Toggle = 'show' | 'hide';

@Component({
    selector: 'dsm-tooltip',
    templateUrl: './tool-tip.component.html',
    styleUrls: ['./tool-tip.component.scss']
})
export class ToolTipComponent implements OnInit {
    @Input() position: Position;
    @Input() value: string;
    @Input() toggle: Toggle = 'show'

    constructor() { }

    ngOnInit(): void {
    }

}
