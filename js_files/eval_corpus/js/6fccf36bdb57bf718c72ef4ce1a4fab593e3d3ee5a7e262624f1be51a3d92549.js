
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(1);
FuzzerInjectionPoint(2);
const v4 = [v2,v2,v2,v2];
FuzzerInjectionPoint(3);
Reflect.apply(v2.reverse, v2, v4);
FuzzerInjectionPoint(4);