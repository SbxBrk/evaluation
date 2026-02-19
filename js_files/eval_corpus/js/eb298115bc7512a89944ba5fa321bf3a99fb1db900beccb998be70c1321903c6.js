
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return { ...a2, __proto__: a2 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(f1(null));
FuzzerInjectionPoint(5);