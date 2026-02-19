
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [Array,Array,Array];
FuzzerInjectionPoint(2);
v1.toJSON = Array;
FuzzerInjectionPoint(3);
JSON.stringify(JSON.stringify(v1));
FuzzerInjectionPoint(4);