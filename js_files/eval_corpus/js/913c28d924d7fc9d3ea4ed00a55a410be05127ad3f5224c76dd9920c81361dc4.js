
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return ~Math;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
constructor().encodeURIComponent(f0);
FuzzerInjectionPoint(5);