
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
const v2 = /7(ab|cde)\1+/musiy;
FuzzerInjectionPoint(4);
const v3 = v2.flags;
FuzzerInjectionPoint(5);
const v6 = constructor(v2, v2).Intl;
FuzzerInjectionPoint(6);
const v7 = v6.DisplayNames;
FuzzerInjectionPoint(7);
try { new v7(v6, v3); } catch (e) {}
FuzzerInjectionPoint(8);
v6.PluralRules.supportedLocalesOf(C1);