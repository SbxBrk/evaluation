
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(4294967296);
FuzzerInjectionPoint(2);
with (Array) {
FuzzerInjectionPoint(3);
    v3[4294967295] = length;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);