
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function* f2(a3, a4) {
FuzzerInjectionPoint(2);
    yield;
FuzzerInjectionPoint(3);
    return Math;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);