
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v2 = 16;
FuzzerInjectionPoint(5);
v2++;
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    const v7 = `
FuzzerInjectionPoint(8);
        Function = F0;
FuzzerInjectionPoint(9);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(10);
    `;
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Number.toString = f5;
FuzzerInjectionPoint(14);
Number.parseInt(Number, v2);
FuzzerInjectionPoint(15);