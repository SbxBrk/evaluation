
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = f1();
FuzzerInjectionPoint(5);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
    Object.defineProperty(a6, Symbol, { configurable: true, enumerable: true, value: -0.692644698762475 });
FuzzerInjectionPoint(7);
    const v9 = { ...a6, [Symbol]: a7 };
FuzzerInjectionPoint(8);
    return f4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4, v3);
FuzzerInjectionPoint(11);
f4(f1, v3);
FuzzerInjectionPoint(12);