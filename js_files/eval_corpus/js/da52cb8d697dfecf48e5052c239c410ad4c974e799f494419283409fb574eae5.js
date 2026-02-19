
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 305;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = ("undefined").constructor;
FuzzerInjectionPoint(4);
v3.fromCharCode(v0).toLowerCase(v3, v0);
FuzzerInjectionPoint(5);