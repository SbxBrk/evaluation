
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /7(ab|cde)\1+/musiy;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    return {};
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v0.toString = f1;
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = constructor(v0).Intl;
FuzzerInjectionPoint(10);
const v10 = v9.PluralRules;
FuzzerInjectionPoint(11);
const v11 = new v10();
FuzzerInjectionPoint(12);
try { v11.selectRange(v0, Int32Array); } catch (e) {}
FuzzerInjectionPoint(13);
const t12 = v9.Segmenter;
FuzzerInjectionPoint(14);
const v14 = new t12(v10);
FuzzerInjectionPoint(15);
const t14 = v14.constructor;
FuzzerInjectionPoint(16);
const v16 = new t14(f1);
FuzzerInjectionPoint(17);
v16.constructor = f5;
FuzzerInjectionPoint(18);