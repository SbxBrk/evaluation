
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
v1[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(3);
v1.indexOf([13,536870887,-1,747125564,0,4294967295,-42175,6,1073741824,1073741824], v1);
FuzzerInjectionPoint(4);