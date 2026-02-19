
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(16);
FuzzerInjectionPoint(2);
const v5 = [16,3663];
FuzzerInjectionPoint(3);
Reflect.apply(v2.indexOf, v2, v5);
FuzzerInjectionPoint(4);