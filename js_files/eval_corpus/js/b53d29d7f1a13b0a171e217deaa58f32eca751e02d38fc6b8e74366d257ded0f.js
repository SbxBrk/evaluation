
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.Intl.PluralRules;
FuzzerInjectionPoint(2);
const v5 = new t0("pl");
FuzzerInjectionPoint(3);
v5.select(-10303);
FuzzerInjectionPoint(4);