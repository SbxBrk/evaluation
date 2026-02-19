
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Uint8Array.length;
FuzzerInjectionPoint(2);
const v6 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(3);
const v8 = new Int8Array(v6);
FuzzerInjectionPoint(4);
v8.indexOf(v1);
FuzzerInjectionPoint(5);