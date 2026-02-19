
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(16, { maxByteLength: 164 });

const v6 = new Float32Array(v4);

v6[2] = v6;

const t3 = this.Float16Array;

new t3(v6);