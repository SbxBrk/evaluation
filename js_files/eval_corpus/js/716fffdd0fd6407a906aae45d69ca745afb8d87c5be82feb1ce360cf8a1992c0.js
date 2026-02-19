
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
gc[Symbol.toPrimitive] = gc;
FuzzerInjectionPoint(2);
delete Uint16Array[gc];
FuzzerInjectionPoint(3);