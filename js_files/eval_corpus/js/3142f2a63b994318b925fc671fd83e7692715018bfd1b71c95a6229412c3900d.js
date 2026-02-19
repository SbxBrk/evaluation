
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(1024);
FuzzerInjectionPoint(2);
const v5 = Array(122);
FuzzerInjectionPoint(3);
v5.fill(v2);
FuzzerInjectionPoint(4);
const v7 = [-1000000000000.0,2.0,-1e-15,-5.0050640670918645];
FuzzerInjectionPoint(5);
const v8 = { [v5]: v7 };
FuzzerInjectionPoint(6);
gc();
FuzzerInjectionPoint(7);