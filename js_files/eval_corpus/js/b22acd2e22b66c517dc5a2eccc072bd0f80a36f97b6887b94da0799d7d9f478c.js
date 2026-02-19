
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [870912396,870912396,15];
FuzzerInjectionPoint(2);
JSON.stringify(JSON.stringify([9,870912396,[v3,15,870912396,v3],9]));
FuzzerInjectionPoint(3);