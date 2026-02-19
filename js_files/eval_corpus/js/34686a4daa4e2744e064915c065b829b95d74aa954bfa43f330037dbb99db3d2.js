
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(128, { maxByteLength: 256 });
FuzzerInjectionPoint(2);
v5.resize();
FuzzerInjectionPoint(3);
const v7 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(4);
const v8 = { ...v7 };
FuzzerInjectionPoint(5);