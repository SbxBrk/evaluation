
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /7(ab|cde)\1+/musiy;
FuzzerInjectionPoint(2);
const v4 = constructor().Intl;
FuzzerInjectionPoint(3);
const v5 = v4.PluralRules;
FuzzerInjectionPoint(4);
const v6 = new v5(v5, v4, v4);
FuzzerInjectionPoint(5);
try { v6.selectRange(v0, Int32Array); } catch (e) {}
FuzzerInjectionPoint(6);
const v8 = v4.Segmenter;
FuzzerInjectionPoint(7);
try { v8.call(); } catch (e) {}
FuzzerInjectionPoint(8);