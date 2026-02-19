
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(3);

const t1 = constructor().Float16Array;

const v7 = new t1(Uint8ClampedArray);

v7.set(v2);