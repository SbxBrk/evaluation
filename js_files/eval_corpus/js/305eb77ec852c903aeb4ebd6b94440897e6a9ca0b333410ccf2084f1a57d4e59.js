
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [306444714];
FuzzerInjectionPoint(2);
const v3 = { maxByteLength: 16 };
FuzzerInjectionPoint(3);
const v4 = v3.constructor;
FuzzerInjectionPoint(4);
v4.setPrototypeOf(v0, v4);
FuzzerInjectionPoint(5);
const v7 = new ArrayBuffer(7, v3);
FuzzerInjectionPoint(6);
const v9 = new Uint8Array(v7);
FuzzerInjectionPoint(7);
v9.set(v0);
FuzzerInjectionPoint(8);