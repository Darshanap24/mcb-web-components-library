import { Directive, HostListener } from '@angular/core';

@Directive({
    selector: '[allowOnlyDates]',
})
export class AllowOnlyDateDirective {

    thisVal: any;
    constructor() { }

    @HostListener('keydown', ['$event']) onKeyDown(e: any) {
        const inputValue = e.target.value;
        const keycode = e.keyCode;

        const numChars = inputValue.length;

        const key = e.which;
        if (key === 8 || e.which === 46) {
            // Do Nothing
        } else if (key === 191 || key === 111) {
            // apply '/' after num
            if (numChars === 1) {
                let thisVal = '0' + inputValue;
                thisVal += '/';
                e.target.value = thisVal;
            } else if (numChars === 4) {
                const thisVal = inputValue;
                const b = '0';
                const position = 3;
                let output = [thisVal.slice(0, position), b, thisVal.slice(position)].join('');
                output += '/';
                e.target.value = output;
            } else if (numChars == 12) {
                const thisVal = inputValue;
                const b = '0';
                const position = 11;
                let output = [thisVal.slice(0, position), b, thisVal.slice(position)].join('');
                output += '/';
                e.target.value = output;
            } else if (numChars == 15) {
                const thisVal = inputValue;
                const b = '0';
                const position = 14;
                let output = [thisVal.slice(0, position), b, thisVal.slice(position)].join('');
                output += '/';
                e.target.value = output;
            }
        } else if (key === 189 || key === 109) {
            // Date after hyphen

            if (numChars != 10) {
                e.preventDefault()
            }

        } else {
            if (numChars === 2 || numChars === 5 || numChars === 13 || numChars === 16) {
                let thisVal = inputValue;
                thisVal += '/';
                e.target.value = thisVal;
            } else if (numChars == 10 && ((key >= 48 && key <= 57) || (key >= 96 && key <= 105))) {
                e.preventDefault()
            }
        }
    }
}
