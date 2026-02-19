
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-3.0,NaN,1000000000.0,3.0,2.0,-1.7976931348623157e+308,-2.220446049250313e-16,168098.68458469096,200.47590625973908,-2.2250738585072014e-308]).flat();
FuzzerInjectionPoint(2);
({}).constructor.freeze(v1);
FuzzerInjectionPoint(3);