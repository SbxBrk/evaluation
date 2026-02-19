
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array[1] = -32168;

const t1 = constructor(-32168, constructor, Int32Array, constructor, constructor).Float16Array;

const v5 = new t1(Int32Array);

new Int16Array(v5);