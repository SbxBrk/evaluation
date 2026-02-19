
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
String.fromCodePoint(65536).split(/[jfoo(?<!bar)baz]/udsy);
FuzzerInjectionPoint(2);