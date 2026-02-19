
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int8Array(1000);
FuzzerInjectionPoint(2);
const v9 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(3);
const v10 = new Uint8Array(v9);
FuzzerInjectionPoint(4);
v10.set(v3, 1);
FuzzerInjectionPoint(5);