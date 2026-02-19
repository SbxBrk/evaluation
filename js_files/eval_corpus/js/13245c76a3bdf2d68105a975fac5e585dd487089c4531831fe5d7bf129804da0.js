
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[52] = 16;
FuzzerInjectionPoint(3);
const v8 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(4);
const v9 = new Uint8ClampedArray(v8);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);