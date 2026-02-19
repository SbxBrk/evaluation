
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1.7976931348623157e+308,5.0,-1.7976931348623157e+308,1.7976931348623157e+308,4.0,-5.0,6.356218052435917];
FuzzerInjectionPoint(2);
Object.seal(v0);
FuzzerInjectionPoint(3);
v0.includes(NaN, NaN);
FuzzerInjectionPoint(4);