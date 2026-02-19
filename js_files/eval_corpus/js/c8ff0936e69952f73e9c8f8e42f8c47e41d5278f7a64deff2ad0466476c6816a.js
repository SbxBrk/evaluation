
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
        const v5 = { 1864: "MAX_VALUE" };
FuzzerInjectionPoint(5);
    `;
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
BigInt64Array.toString = f1;
FuzzerInjectionPoint(9);
constructor().escape(BigInt64Array);
FuzzerInjectionPoint(10);