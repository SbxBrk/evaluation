
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

Float32Array[2] = 256;

const v5 = new v1(Float32Array);

const v10 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });

const v11 = new Uint8ClampedArray(v10);

v11.set(v5);