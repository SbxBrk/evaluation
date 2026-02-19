
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    v5.constructor.freeze(v5);
FuzzerInjectionPoint(4);
    return v5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v8 = f0(f0, f0, f0, f0);
FuzzerInjectionPoint(7);
f0(v8, v8, v8, v8);
FuzzerInjectionPoint(8);