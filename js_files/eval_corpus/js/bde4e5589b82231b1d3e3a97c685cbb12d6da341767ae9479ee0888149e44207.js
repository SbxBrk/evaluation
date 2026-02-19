
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(16, { maxByteLength: 164 });

const v6 = new Float32Array(v4);

const t2 = this.Float16Array;

new t2(v6);