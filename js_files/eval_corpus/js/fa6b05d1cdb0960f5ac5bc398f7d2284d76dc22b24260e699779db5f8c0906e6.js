
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(5);
    const v5 = /W/dsgi;
FuzzerInjectionPoint(6);
    Object.defineProperty(v5, "e", { configurable: true, value: v5 });
FuzzerInjectionPoint(7);
    Object.defineProperty(v5, "e", { configurable: true, enumerable: true, value: f0 });
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v6 = f1();
FuzzerInjectionPoint(11);
f1(v6, v6, f1);
FuzzerInjectionPoint(12);