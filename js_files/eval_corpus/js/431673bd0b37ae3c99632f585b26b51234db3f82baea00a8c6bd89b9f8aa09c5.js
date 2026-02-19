
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = { 11: Date };
FuzzerInjectionPoint(3);
    const v7 = v6.constructor;
FuzzerInjectionPoint(4);
    v7.values(a2);
FuzzerInjectionPoint(5);
    v7.freeze(v6);
FuzzerInjectionPoint(6);
    return v6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1(f1(f1));
FuzzerInjectionPoint(9);