
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigInt64Array();
FuzzerInjectionPoint(2);
constructor().performance.measureMemory();
FuzzerInjectionPoint(3);
new Int16Array();
FuzzerInjectionPoint(4);