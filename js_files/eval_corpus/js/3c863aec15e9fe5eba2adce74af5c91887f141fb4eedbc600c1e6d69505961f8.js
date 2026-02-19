
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array();
FuzzerInjectionPoint(2);
const v3 = v2.constructor;
FuzzerInjectionPoint(3);
const v5 = new v3(8);
FuzzerInjectionPoint(4);
const v9 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
const v10 = new v3(v9);
FuzzerInjectionPoint(6);
v10.set(v5);
FuzzerInjectionPoint(7);