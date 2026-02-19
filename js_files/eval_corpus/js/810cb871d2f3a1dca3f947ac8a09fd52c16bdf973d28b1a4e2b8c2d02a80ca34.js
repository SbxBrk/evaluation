
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

}
FuzzerInjectionPoint(3);
const v3 = constructor();
FuzzerInjectionPoint(4);
const v4 = v3.Intl;
FuzzerInjectionPoint(5);
const t4 = v4.DateTimeFormat;
FuzzerInjectionPoint(6);
const v6 = t4(v4, v4, C1, C1);
FuzzerInjectionPoint(7);
try { v6.formatToParts(C1); } catch (e) {}
FuzzerInjectionPoint(8);
const v8 = v4.PluralRules;
FuzzerInjectionPoint(9);
const v9 = new v8();
FuzzerInjectionPoint(10);
const v10 = v9.resolvedOptions();
FuzzerInjectionPoint(11);
const v11 = v4.Segmenter;
FuzzerInjectionPoint(12);
const v12 = new v11(v11, v3, v4, v8, v11);
FuzzerInjectionPoint(13);
const v13 = v12.constructor;
FuzzerInjectionPoint(14);
const v14 = new v13();
FuzzerInjectionPoint(15);
const v15 = v14.segment();
FuzzerInjectionPoint(16);
v15.containing(v10, v15.containing(v12, v3, v13, v15), C1, v10);