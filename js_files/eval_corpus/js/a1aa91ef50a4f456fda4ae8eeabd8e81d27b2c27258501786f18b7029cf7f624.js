
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0]).flat();
FuzzerInjectionPoint(2);
v1.unshift(v1);
FuzzerInjectionPoint(3);