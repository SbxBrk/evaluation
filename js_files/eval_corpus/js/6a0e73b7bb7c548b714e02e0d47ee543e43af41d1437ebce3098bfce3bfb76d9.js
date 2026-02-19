
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(Int16Array, constructor, constructor, constructor).Float16Array;

const v5 = new t0(ArrayBuffer);

v5.constructor = Int16Array;

v5.slice();