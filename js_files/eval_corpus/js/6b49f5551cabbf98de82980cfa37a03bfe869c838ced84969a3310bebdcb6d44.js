
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
for (const v3 in v1.toLocaleString(v1)) {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);