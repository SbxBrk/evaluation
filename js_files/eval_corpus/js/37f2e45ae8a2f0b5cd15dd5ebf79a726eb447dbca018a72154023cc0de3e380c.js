
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(71);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    return 11;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v3.toString = f4;
FuzzerInjectionPoint(6);
v3[30] = v3;
FuzzerInjectionPoint(7);
v3.toSorted();
FuzzerInjectionPoint(8);