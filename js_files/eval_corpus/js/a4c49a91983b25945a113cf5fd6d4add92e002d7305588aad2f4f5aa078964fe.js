
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(constructor, 7, constructor, 7).Float16Array;

Float32Array[2] = 7;

const v5 = new v3(Float32Array);

const v9 = new SharedArrayBuffer(7, { maxByteLength: "4294967297" });

const v11 = new Int16Array(v9);

v11.set(v5);