
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.0,1000000000.0];
FuzzerInjectionPoint(2);
const v2 = ("o").species;
FuzzerInjectionPoint(3);
v1.constructor = v2;
FuzzerInjectionPoint(4);
v1.splice(v2, v2, v1, v2, v2, v1, v1);
FuzzerInjectionPoint(5);