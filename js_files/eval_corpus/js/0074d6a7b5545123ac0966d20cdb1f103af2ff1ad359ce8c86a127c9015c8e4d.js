
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0;
FuzzerInjectionPoint(2);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(3);
    4 ** (v0 / 4);
FuzzerInjectionPoint(4);
    v0++;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);