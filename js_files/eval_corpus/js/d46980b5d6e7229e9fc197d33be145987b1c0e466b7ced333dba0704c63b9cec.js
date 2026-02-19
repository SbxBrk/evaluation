
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(1134);
FuzzerInjectionPoint(2);
([53896,2,16,536870887,2146392764,4294967297,-4294967295]).concat(...[-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974], ...v2);
FuzzerInjectionPoint(3);