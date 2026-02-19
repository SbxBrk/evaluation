
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 389533262 };
FuzzerInjectionPoint(2);
const v5 = new SharedArrayBuffer(1205, v3);
FuzzerInjectionPoint(3);
const v6 = new Uint8Array(v5);
FuzzerInjectionPoint(4);
const v10 = new ArrayBuffer(3233, v3);
FuzzerInjectionPoint(5);
const v11 = new Uint16Array(v10);
FuzzerInjectionPoint(6);
v11.set(v6);
FuzzerInjectionPoint(7);