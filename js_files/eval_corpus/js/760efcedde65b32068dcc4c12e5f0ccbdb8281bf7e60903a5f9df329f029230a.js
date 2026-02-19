
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[1000.0,-5.0,-1.0,0.8844000676993781,1000000000.0]];
FuzzerInjectionPoint(2);
JSON.stringify(v1.flat(v1));
FuzzerInjectionPoint(3);