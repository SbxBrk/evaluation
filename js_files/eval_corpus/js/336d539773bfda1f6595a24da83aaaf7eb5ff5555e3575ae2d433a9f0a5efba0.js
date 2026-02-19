
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 1326810309 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
v6[22] = v6;
FuzzerInjectionPoint(4);
const v12 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
const v13 = new Int32Array(v12);
FuzzerInjectionPoint(6);
v13.set(v6);
FuzzerInjectionPoint(7);