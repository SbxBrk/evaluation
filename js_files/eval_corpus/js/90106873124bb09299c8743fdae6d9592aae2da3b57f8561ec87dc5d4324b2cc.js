
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    f0 += Int8Array;
FuzzerInjectionPoint(3);
    return gc();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0(f0, f0, f0);
FuzzerInjectionPoint(6);