
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[0] = -268435456;

const t1 = constructor().Float16Array;

const v5 = new t1(Int32Array);

v5.includes(v5[2]);