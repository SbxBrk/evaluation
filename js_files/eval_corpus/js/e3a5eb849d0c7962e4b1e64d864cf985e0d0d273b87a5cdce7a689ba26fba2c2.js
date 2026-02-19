
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
const v3 = ({}).constructor;
FuzzerInjectionPoint(3);
v0[9] = undefined;
FuzzerInjectionPoint(4);
v0.length = 1;
FuzzerInjectionPoint(5);
v3.seal(v0);
FuzzerInjectionPoint(6);
v0.length = 19140;
FuzzerInjectionPoint(7);