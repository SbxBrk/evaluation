
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -1.7976931348623157e+308 + -1.7976931348623157e+308;
FuzzerInjectionPoint(2);
const v4 = ([-865879.4747004735]).fill.call(v1);
FuzzerInjectionPoint(3);
v4.toExponential();
FuzzerInjectionPoint(4);
v4.toFixed();
FuzzerInjectionPoint(5);