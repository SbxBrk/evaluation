
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array <<= Int16Array;

const t1 = constructor().Float16Array;

const v5 = new t1(Int32Array);

v5.includes(Int16Array);