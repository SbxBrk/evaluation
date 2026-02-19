
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { 10: NaN };
FuzzerInjectionPoint(3);
    v2[Symbol.toStringTag] = v2;
FuzzerInjectionPoint(4);
    return v2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v5 = f0();
FuzzerInjectionPoint(7);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
    Object.defineProperty(a8, Symbol, { configurable: true, enumerable: true, value: f6 });
FuzzerInjectionPoint(9);
    return { ...a8 };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f6(f0, v5);
FuzzerInjectionPoint(12);