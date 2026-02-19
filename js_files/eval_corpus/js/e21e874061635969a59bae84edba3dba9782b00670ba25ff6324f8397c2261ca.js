
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const v4 = Math.sinh(4294967297);

const v5 = v1.Float16Array;

const v10 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v11 = new v5(v10);

v11.lastIndexOf(v4);