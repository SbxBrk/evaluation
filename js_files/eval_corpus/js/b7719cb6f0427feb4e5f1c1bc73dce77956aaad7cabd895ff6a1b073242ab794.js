
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/viy;
FuzzerInjectionPoint(4);
    `;
FuzzerInjectionPoint(5);
    return v2.trimEnd();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
BigInt64Array.toString = f1;
FuzzerInjectionPoint(8);
constructor().escape(BigInt64Array);
FuzzerInjectionPoint(9);