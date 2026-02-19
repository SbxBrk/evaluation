
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return { c: a3, 1: 0.0, ...a3 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2(f2(55082.13811041019));
FuzzerInjectionPoint(5);