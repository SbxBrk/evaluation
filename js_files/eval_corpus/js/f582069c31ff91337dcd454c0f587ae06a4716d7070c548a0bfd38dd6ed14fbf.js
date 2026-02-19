
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array();
FuzzerInjectionPoint(2);
v2[1] = -9007199254740990;
FuzzerInjectionPoint(3);
const v7 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(4);
const v9 = new Int32Array(v7);
FuzzerInjectionPoint(5);
v9.set(v2);
FuzzerInjectionPoint(6);