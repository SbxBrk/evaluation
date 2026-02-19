
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(512);
FuzzerInjectionPoint(2);
const v5 = new Float32Array(129);
FuzzerInjectionPoint(3);
const v6 = v2[129];
FuzzerInjectionPoint(4);
const v7 = [1.7822629079210675e+308];
FuzzerInjectionPoint(5);
const v9 = [v6];
FuzzerInjectionPoint(6);
Reflect.apply(v7.indexOf, v5, v9);
FuzzerInjectionPoint(7);