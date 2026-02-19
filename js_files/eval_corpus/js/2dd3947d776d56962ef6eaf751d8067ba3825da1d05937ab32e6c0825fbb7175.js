
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return Map;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1 > Map;
FuzzerInjectionPoint(5);