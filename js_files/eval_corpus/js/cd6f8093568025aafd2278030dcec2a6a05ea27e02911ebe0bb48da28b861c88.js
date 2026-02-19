
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[0] = 1604386707;

const t1 = constructor().Float16Array;

const v6 = new t1(Int32Array);

new Uint8ClampedArray(v6);