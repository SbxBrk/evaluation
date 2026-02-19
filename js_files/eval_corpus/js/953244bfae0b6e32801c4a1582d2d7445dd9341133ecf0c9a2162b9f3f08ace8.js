
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 6;
FuzzerInjectionPoint(2);
with (11) {
FuzzerInjectionPoint(3);
    v1 -= 13;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);