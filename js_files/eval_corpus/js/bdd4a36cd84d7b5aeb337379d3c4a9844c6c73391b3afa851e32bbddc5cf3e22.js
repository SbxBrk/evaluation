
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        constructor.maximumFractionDigits = Math;
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Number.toString = f1;
FuzzerInjectionPoint(9);
const v8 = (32).constructor;
FuzzerInjectionPoint(10);
v8.parseInt(v8, 32);
FuzzerInjectionPoint(11);