
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = -6.116819565431417e+306 << -6.116819565431417e+306;
FuzzerInjectionPoint(2);
const v2 = v1 / v1;
FuzzerInjectionPoint(3);
const v5 = Array(3038);
FuzzerInjectionPoint(4);
v5[1344] = v2;
FuzzerInjectionPoint(5);
JSON.stringify(v5, v1);
FuzzerInjectionPoint(6);
JSON.stringify(v5);
FuzzerInjectionPoint(7);