
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 2349;
FuzzerInjectionPoint(2);
for (; v1--;) {
FuzzerInjectionPoint(3);
    BigUint64Array[2] += -2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);