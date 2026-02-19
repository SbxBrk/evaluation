
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });

const v8 = new Uint32Array(v6);

const v12 = new ArrayBuffer(125, { maxByteLength: 125 });

const v13 = new v1(v12);

v13.set(v8);