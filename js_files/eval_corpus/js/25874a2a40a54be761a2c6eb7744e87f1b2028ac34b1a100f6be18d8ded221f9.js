
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    const v6 = v5.constructor;
FuzzerInjectionPoint(4);
    Object.defineProperty(v5, 6, { configurable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(5);
    v6.values(a1);
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0(f0));
FuzzerInjectionPoint(9);