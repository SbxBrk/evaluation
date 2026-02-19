
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(4);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
    `;
FuzzerInjectionPoint(7);
    return v2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
BigInt64Array.toString = f1;
FuzzerInjectionPoint(10);
constructor(constructor, constructor, f1, constructor, constructor).escape(BigInt64Array);
FuzzerInjectionPoint(11);