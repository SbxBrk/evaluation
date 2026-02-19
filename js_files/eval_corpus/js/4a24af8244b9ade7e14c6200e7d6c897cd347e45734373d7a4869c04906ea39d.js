
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { maxByteLength: 1073741825 };
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(1024, v3);
FuzzerInjectionPoint(3);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
const v8 = new Int16Array(v3);
FuzzerInjectionPoint(5);
const t4 = v8.constructor;
FuzzerInjectionPoint(6);
new t4(v6);
FuzzerInjectionPoint(7);