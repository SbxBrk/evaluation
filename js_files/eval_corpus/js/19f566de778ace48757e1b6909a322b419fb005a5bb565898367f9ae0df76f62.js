
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = constructor();
FuzzerInjectionPoint(5);
const v4 = v3.Intl;
FuzzerInjectionPoint(6);
const v5 = v4.PluralRules;
FuzzerInjectionPoint(7);
let v6;
FuzzerInjectionPoint(8);
try { v6 = v5(); } catch (e) {}
FuzzerInjectionPoint(9);
const v7 = new v5(v5, v5, v3);
FuzzerInjectionPoint(10);
let v8;
FuzzerInjectionPoint(11);
try { v8 = v7.selectRange(v7, F0); } catch (e) {}
FuzzerInjectionPoint(12);
const t11 = v4.Segmenter;
FuzzerInjectionPoint(13);
const v10 = new t11(v7, v8, v6, v8);
FuzzerInjectionPoint(14);
const v11 = v10.constructor;
FuzzerInjectionPoint(15);
try { v11.apply(v11, v11, v11, v11, v11); } catch (e) {}
FuzzerInjectionPoint(16);