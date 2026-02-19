
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5) {
FuzzerInjectionPoint(5);
    const v6 = `
FuzzerInjectionPoint(6);
        Function = F0;
FuzzerInjectionPoint(7);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Number.toString = f4;
FuzzerInjectionPoint(12);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(13);