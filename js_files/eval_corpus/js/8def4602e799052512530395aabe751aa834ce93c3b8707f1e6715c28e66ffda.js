
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int16Array[1] = 71;

const t1 = constructor().Float16Array;

const v5 = new t1(Int16Array);

new Uint32Array(v5);