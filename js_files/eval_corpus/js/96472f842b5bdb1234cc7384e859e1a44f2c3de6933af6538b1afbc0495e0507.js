
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(2);
const v4 = new v3(v3, v3, v3, v3);
FuzzerInjectionPoint(3);
class C6 extends v4.constructor {

}
FuzzerInjectionPoint(5);
new C6();