
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array <<= Int16Array;

const t1 = constructor(65536, constructor, constructor, constructor, constructor).Float16Array;

const v6 = new t1(Int32Array);

v6.includes(Int16Array, 65536);