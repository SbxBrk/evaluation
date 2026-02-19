
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(21);
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v5, v5, "6");
FuzzerInjectionPoint(3);
v6.constructor = Int8Array;
FuzzerInjectionPoint(4);
v6.slice();
FuzzerInjectionPoint(5);