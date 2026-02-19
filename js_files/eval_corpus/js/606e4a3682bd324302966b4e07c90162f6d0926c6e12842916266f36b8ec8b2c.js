
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [4.0,-514693.11538302054,-297909.1887709042,0.0,273.4575965389688,-1000000.0];
FuzzerInjectionPoint(2);
Reflect.apply(v1.concat, 1333, v1);
FuzzerInjectionPoint(3);