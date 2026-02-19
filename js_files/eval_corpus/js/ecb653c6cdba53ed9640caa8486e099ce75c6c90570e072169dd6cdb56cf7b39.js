
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = constructor().Intl;
FuzzerInjectionPoint(5);
v3.PluralRules.supportedLocalesOf(f0);
FuzzerInjectionPoint(6);
const v6 = v3.Segmenter;
FuzzerInjectionPoint(7);
const v7 = new v6(v6, v6, v6, f0);
FuzzerInjectionPoint(8);
const v8 = v7.segment;
FuzzerInjectionPoint(9);
try { v8.call(); } catch (e) {}
FuzzerInjectionPoint(10);