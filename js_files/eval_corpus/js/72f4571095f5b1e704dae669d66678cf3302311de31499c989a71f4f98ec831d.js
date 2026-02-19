
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = [`536870912${64}-2147483647`];
FuzzerInjectionPoint(2);
Reflect.apply(Date.parse, Date, v4);
FuzzerInjectionPoint(3);