
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return undefined;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
constructor().encodeURI(f1);
FuzzerInjectionPoint(5);