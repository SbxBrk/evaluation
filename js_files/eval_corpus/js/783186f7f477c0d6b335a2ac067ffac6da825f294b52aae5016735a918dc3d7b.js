
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0();
FuzzerInjectionPoint(5);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
    Object.defineProperty(a5, Symbol, { configurable: true, enumerable: true, value: f3 });
FuzzerInjectionPoint(7);
    return { ...a5 };
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3(f3, v2);
FuzzerInjectionPoint(10);
gc();
FuzzerInjectionPoint(11);
f3(f0, v2);
FuzzerInjectionPoint(12);