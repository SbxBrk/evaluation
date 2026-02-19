
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
constructor().performance.measureMemory();
FuzzerInjectionPoint(2);
new Uint16Array(1073741825);
FuzzerInjectionPoint(3);