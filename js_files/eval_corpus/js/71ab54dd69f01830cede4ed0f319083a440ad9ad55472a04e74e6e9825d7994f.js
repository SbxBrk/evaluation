
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v12 = new SharedArrayBuffer(9, { maxByteLength: 2649272740 });
FuzzerInjectionPoint(2);
const v14 = new Int8Array(v12);
FuzzerInjectionPoint(3);
v14[8] = v14;
FuzzerInjectionPoint(4);
~-9007199254740991;
FuzzerInjectionPoint(5);