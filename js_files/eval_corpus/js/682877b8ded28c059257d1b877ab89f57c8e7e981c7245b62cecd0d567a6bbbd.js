
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = ("-16").normalize("n"); } catch (e) {}
FuzzerInjectionPoint(3);
const v6 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(4);
const v7 = new v6(v6);
FuzzerInjectionPoint(5);
new v6(v2, v7.resolvedOptions());
FuzzerInjectionPoint(6);