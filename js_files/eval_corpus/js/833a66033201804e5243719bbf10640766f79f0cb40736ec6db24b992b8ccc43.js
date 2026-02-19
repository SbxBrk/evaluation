
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int8Array.collation = "unicode";
FuzzerInjectionPoint(2);
("function").localeCompare(2.2250738585072014e-308, "function", Int8Array);
FuzzerInjectionPoint(3);