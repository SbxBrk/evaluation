
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = `
FuzzerInjectionPoint(3);
        9223372036854775807 >>> 9223372036854775807;
FuzzerInjectionPoint(4);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Number.toString = f2;
FuzzerInjectionPoint(9);
Number.parseInt(Number, 16);
FuzzerInjectionPoint(10);