
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = constructor(12n).Intl;
FuzzerInjectionPoint(5);
const v7 = v6.DisplayNames;
FuzzerInjectionPoint(6);
try { new v7("bigint", F0); } catch (e) {}
FuzzerInjectionPoint(7);
const t6 = v6.NumberFormat;
FuzzerInjectionPoint(8);
t6().format(12n);
FuzzerInjectionPoint(9);
const v12 = v6.Segmenter;
FuzzerInjectionPoint(10);
const v13 = new v12();
FuzzerInjectionPoint(11);
const v15 = new v12(v13.segment(v12));
FuzzerInjectionPoint(12);
v15.resolvedOptions();
FuzzerInjectionPoint(13);