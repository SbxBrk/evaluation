
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.test.verifySourcePositions;
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return a4;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v2(f3);
FuzzerInjectionPoint(6);