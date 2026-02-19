
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(3083, { maxByteLength: 2487047277 });
FuzzerInjectionPoint(2);
const v6 = new Uint32Array(v4);
FuzzerInjectionPoint(3);
for (const v7 in v6) {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);