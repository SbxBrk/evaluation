
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0];
FuzzerInjectionPoint(2);
v1[2] = 5;
FuzzerInjectionPoint(3);
const v4 = new SharedArrayBuffer(2496);
FuzzerInjectionPoint(4);
const v6 = new Int32Array(v4);
FuzzerInjectionPoint(5);
v6.set(v1);
FuzzerInjectionPoint(6);