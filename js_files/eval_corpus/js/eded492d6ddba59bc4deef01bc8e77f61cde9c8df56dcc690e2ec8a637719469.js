
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array(257);
FuzzerInjectionPoint(2);
const v8 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(3);
for (const v9 of v3) {
FuzzerInjectionPoint(4);
    v8["register"](Math, Float32Array, JSON);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);