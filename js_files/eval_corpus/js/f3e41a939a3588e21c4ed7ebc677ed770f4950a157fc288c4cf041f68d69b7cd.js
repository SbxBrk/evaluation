
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(Int32Array, constructor);

const v3 = v2.Float16Array;

const v4 = new v3(Int32Array);

v4.indexOf(v4, v4, v2, v3);