
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Float32Array(512);

const v4 = v3.join(Uint8ClampedArray);

v4.search(v4);

gc();