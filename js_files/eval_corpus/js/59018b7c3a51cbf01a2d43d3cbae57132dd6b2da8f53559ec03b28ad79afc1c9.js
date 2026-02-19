
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(159, { maxByteLength: 536870889 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });
FuzzerInjectionPoint(4);
const v13 = new Uint32Array(v12);
FuzzerInjectionPoint(5);
v13.set(v6);
FuzzerInjectionPoint(6);