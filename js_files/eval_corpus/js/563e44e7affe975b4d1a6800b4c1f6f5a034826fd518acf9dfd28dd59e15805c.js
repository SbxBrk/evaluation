
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
v3[1] = -2.2250738585072014e-308;
FuzzerInjectionPoint(3);
const v8 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(4);
const v9 = new Uint8Array(v8);
FuzzerInjectionPoint(5);
v9.set(v3);
FuzzerInjectionPoint(6);