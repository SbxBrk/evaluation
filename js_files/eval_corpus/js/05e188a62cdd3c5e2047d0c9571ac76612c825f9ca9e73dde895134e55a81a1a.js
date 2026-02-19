
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;
FuzzerInjectionPoint(2);
const v3 = Array();
FuzzerInjectionPoint(3);
v3[1] = v0;
FuzzerInjectionPoint(4);
const v8 = new SharedArrayBuffer(1453, { maxByteLength: 1453 });
FuzzerInjectionPoint(5);
const v9 = new Uint8Array(v8);
FuzzerInjectionPoint(6);
v9.set(v3);
FuzzerInjectionPoint(7);