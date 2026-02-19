
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(Float32Array);

Object.defineProperty(v5, "constructor", { enumerable: true, value: Int32Array });

v5.slice();