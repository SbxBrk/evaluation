
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v2[12];
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f1();
FuzzerInjectionPoint(8);
v5.small(f1).slice(3).toWellFormed(3, v5);
FuzzerInjectionPoint(9);