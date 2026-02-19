
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5);
FuzzerInjectionPoint(3);
const v9 = new Uint8ClampedArray(491);
FuzzerInjectionPoint(4);
v6.set(v9);
FuzzerInjectionPoint(5);