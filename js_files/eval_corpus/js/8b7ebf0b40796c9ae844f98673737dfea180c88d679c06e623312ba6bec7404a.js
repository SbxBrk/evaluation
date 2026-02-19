
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = -8;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
with (5) {
FuzzerInjectionPoint(4);
    v1 -= 13;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);