
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-596992.2717851705,1.3656356845740762e+308];
FuzzerInjectionPoint(2);
v1[102] = 4.026631137069517e+307;
FuzzerInjectionPoint(3);
v1.includes(-16887n, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(4);