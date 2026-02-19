
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(2);
const v1 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(3);
const v2 = v1.flat(v1);
FuzzerInjectionPoint(4);
v0.f = [39669,12];
FuzzerInjectionPoint(5);
typeof v0.concat(...v1, ...v1, ...v0, v2);
FuzzerInjectionPoint(6);