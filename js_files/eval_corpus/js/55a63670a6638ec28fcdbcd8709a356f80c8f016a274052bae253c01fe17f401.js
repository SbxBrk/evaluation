
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1.prototype;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
C4.toString = f0;
FuzzerInjectionPoint(7);
const v6 = constructor();
FuzzerInjectionPoint(8);
const v7 = v6.Intl;
FuzzerInjectionPoint(9);
const t8 = v7.Segmenter;
FuzzerInjectionPoint(10);
const v9 = new t8();
FuzzerInjectionPoint(11);
const v10 = v9.segment(v9, v7, v6, v9, v6);
FuzzerInjectionPoint(12);
try { v10.containing(C4); } catch (e) {}