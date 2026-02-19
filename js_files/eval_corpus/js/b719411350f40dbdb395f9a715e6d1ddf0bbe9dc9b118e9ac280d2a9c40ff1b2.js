
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new SharedArrayBuffer(2162);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(v3);
FuzzerInjectionPoint(3);
v5.constructor = Float32Array;
FuzzerInjectionPoint(4);
v5.slice();
FuzzerInjectionPoint(5);