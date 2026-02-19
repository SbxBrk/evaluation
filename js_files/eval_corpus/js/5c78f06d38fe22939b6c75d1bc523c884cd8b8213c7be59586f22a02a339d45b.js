
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(2);
const v4 = new Int32Array(v2);
FuzzerInjectionPoint(3);
v4.constructor = constructor().Float16Array;
FuzzerInjectionPoint(4);
v4.slice();
FuzzerInjectionPoint(5);