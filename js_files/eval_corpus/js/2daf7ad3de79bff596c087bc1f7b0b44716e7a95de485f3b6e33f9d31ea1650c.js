
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Array[0] = Array;
FuzzerInjectionPoint(2);
([Reflect.preventExtensions(Array)]).indexOf.apply(Array, Array);
FuzzerInjectionPoint(3);