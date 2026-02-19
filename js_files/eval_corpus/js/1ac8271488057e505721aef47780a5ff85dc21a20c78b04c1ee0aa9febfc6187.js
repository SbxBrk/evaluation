
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(2);
v0[6] = undefined;
FuzzerInjectionPoint(3);
({}).constructor.freeze(v0);
FuzzerInjectionPoint(4);
v0.includes(undefined, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(5);