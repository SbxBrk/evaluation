
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [129,-797630106,55648,-1962609088,1073741824];
FuzzerInjectionPoint(2);
Reflect.preventExtensions(Array);
FuzzerInjectionPoint(3);
Reflect.apply(v0.indexOf, Array, v0);
FuzzerInjectionPoint(4);