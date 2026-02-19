
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -15315;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v5 = ("255").constructor.fromCharCode(-58759, -58759, v0);
FuzzerInjectionPoint(4);
v5.localeCompare(-58759, v1, "255", v5);
FuzzerInjectionPoint(5);