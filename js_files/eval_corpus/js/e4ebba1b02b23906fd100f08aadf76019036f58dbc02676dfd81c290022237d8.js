
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v5);
FuzzerInjectionPoint(3);
const v11 = new ArrayBuffer(1022, { maxByteLength: 1022 });
FuzzerInjectionPoint(4);
const v12 = new Int32Array(v11);
FuzzerInjectionPoint(5);
v12.set(v6);
FuzzerInjectionPoint(6);