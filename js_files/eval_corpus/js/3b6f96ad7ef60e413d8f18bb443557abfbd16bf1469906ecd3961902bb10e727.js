
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-8401,1073741824,8];
FuzzerInjectionPoint(2);
const v1 = [9,22839,4294967297];
FuzzerInjectionPoint(3);
v1[9] = v0.length;
FuzzerInjectionPoint(4);
({}).constructor.entries(v1);
FuzzerInjectionPoint(5);