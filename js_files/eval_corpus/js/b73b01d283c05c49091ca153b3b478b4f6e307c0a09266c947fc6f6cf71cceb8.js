
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return a3;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1[0] = -9007199254740990;
FuzzerInjectionPoint(5);
const v5 = new Int32Array(f1);
FuzzerInjectionPoint(6);
v5.toSorted();
FuzzerInjectionPoint(7);