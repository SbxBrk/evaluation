
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v1.replaceAll(v1[12]);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v5 = f0();
FuzzerInjectionPoint(8);
const v6 = v5.trim();
FuzzerInjectionPoint(9);
v6.toWellFormed(v5, v6);
FuzzerInjectionPoint(10);