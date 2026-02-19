
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = ([Uint8Array,Int16Array,f0.bind()])[2];
FuzzerInjectionPoint(5);
d8.test.verifySourcePositions(v7);
FuzzerInjectionPoint(6);