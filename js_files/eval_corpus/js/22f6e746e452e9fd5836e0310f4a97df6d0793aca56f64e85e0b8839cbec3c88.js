
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = { 105: a1 };
FuzzerInjectionPoint(3);
    v3.constructor.freeze(v3);
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f0();
FuzzerInjectionPoint(7);
f0(v6, v6);
FuzzerInjectionPoint(8);