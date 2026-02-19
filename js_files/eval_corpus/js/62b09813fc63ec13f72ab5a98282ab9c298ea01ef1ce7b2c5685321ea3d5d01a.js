
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 9007199254740991n;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
const v3 = { [v1]: -1073741824 };
FuzzerInjectionPoint(4);