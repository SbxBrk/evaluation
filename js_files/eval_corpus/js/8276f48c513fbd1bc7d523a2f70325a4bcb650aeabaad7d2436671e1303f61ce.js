
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return { [268435441]: "object" };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
d8.test.verifySourcePositions(f0);
FuzzerInjectionPoint(5);