
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0,-723239.5043403825,-5.0,2.220446049250313e-16];
FuzzerInjectionPoint(2);
v1.toString = Date;
FuzzerInjectionPoint(3);
const v4 = new Uint16Array(4096);
FuzzerInjectionPoint(4);
const v5 = v4.join(v1);
FuzzerInjectionPoint(5);
try { v5.match(v5); } catch (e) {}
FuzzerInjectionPoint(6);