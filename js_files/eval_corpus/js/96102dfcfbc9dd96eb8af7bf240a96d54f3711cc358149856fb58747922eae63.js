
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(2);
const v7 = new Uint16Array(v6);
FuzzerInjectionPoint(3);
const v10 = new SharedArrayBuffer(491, { maxByteLength: 3768 });
FuzzerInjectionPoint(4);
const v12 = new Uint8ClampedArray(v10);
FuzzerInjectionPoint(5);
v12.set(v7);
FuzzerInjectionPoint(6);