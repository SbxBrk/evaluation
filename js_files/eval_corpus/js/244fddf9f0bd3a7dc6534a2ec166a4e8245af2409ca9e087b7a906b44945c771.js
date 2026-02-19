
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
v3.register(Date);
FuzzerInjectionPoint(3);
v3[Symbol] = Date;
FuzzerInjectionPoint(4);
new Int16Array(268435456);
FuzzerInjectionPoint(5);