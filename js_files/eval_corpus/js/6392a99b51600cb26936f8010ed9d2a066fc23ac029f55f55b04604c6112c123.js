
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Reflect.preventExtensions(Array);
FuzzerInjectionPoint(2);
const v5 = [2334];
FuzzerInjectionPoint(3);
v5.fill(NaN);
FuzzerInjectionPoint(4);
Reflect.apply(v5.indexOf, Array, v5);
FuzzerInjectionPoint(5);