
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = Array();
FuzzerInjectionPoint(2);
v3[4] = 736384.9112000279;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(129, { maxByteLength: 268435456 });
FuzzerInjectionPoint(4);
const v9 = new Uint32Array(v8);
FuzzerInjectionPoint(5);
v9.set(v3);
FuzzerInjectionPoint(6);