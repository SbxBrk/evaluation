
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,-2.220446049250313e-16,-0.44581556289513813,3.292719458069917e+307];
FuzzerInjectionPoint(2);
v0.pop();
FuzzerInjectionPoint(3);
const v3 = new Uint16Array(v0);
FuzzerInjectionPoint(4);
v3.toSorted();
FuzzerInjectionPoint(5);