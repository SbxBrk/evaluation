
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor("string", "string", "string", constructor, "string").Intl.Collator;
FuzzerInjectionPoint(2);
v4(v4, constructor).compare("string", "string");
FuzzerInjectionPoint(3);