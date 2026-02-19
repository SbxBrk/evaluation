
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-9007199254740991,2147483649,-32303,-9007199254740990,6,-16584,4294967296,-1024,-162712302,-61246];
FuzzerInjectionPoint(2);
({ __proto__: v1 }).indexOf(4n);
FuzzerInjectionPoint(3);