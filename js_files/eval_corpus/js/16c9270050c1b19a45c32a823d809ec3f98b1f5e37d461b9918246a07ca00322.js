
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return gc();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
([Date,-2.2250738585072014e-308]).toSorted(f2);
FuzzerInjectionPoint(5);