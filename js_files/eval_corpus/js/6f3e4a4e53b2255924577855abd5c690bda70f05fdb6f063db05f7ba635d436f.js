
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new FinalizationRegistry(Date);
FuzzerInjectionPoint(2);
v4[Symbol] = Date;
FuzzerInjectionPoint(3);
new Uint8Array(1508291453);
FuzzerInjectionPoint(4);