
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
/\P{gc=Decimal_Number}abc|def|ghixabc?/mvsy.compile(-4.0).exec(-4.0);
FuzzerInjectionPoint(2);