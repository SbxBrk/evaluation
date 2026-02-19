
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array();
FuzzerInjectionPoint(2);
const t1 = v2.constructor;
FuzzerInjectionPoint(3);
const v5 = new t1(8);
FuzzerInjectionPoint(4);
const v10 = new ArrayBuffer(1022, { maxByteLength: 268435456 });
FuzzerInjectionPoint(5);
const v11 = new Int16Array(v10);
FuzzerInjectionPoint(6);
v11.set(v5);
FuzzerInjectionPoint(7);