
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1000000000.0,-723239.5043403825,-5.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
const v3 = new Uint16Array(4096);
FuzzerInjectionPoint(3);
const v4 = v3.join(v0);
FuzzerInjectionPoint(4);
try { v4.match(v4); } catch (e) {}
FuzzerInjectionPoint(5);