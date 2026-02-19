
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(Float32Array);
FuzzerInjectionPoint(2);
v2.constructor = constructor().Float16Array;
FuzzerInjectionPoint(3);
v2.slice();
FuzzerInjectionPoint(4);