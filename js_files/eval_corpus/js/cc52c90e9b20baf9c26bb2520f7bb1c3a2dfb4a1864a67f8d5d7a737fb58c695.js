
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    const v3 = `
FuzzerInjectionPoint(3);
        const v4 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
        const t3 = 10;
FuzzerInjectionPoint(5);
        new t3(v4, f2, ...v4);
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    return v3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array.toString = f2;
FuzzerInjectionPoint(10);
constructor().escape(BigInt64Array);
FuzzerInjectionPoint(11);