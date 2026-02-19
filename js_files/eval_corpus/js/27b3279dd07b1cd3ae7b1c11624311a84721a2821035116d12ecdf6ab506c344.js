
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = [C1,1000000.0];
FuzzerInjectionPoint(4);
const v3 = v2[1];
FuzzerInjectionPoint(5);
const v5 = [C1,[]];
FuzzerInjectionPoint(6);
const v6 = v5[1];
FuzzerInjectionPoint(7);
const v9 = constructor(v2, 1000000.0).Intl;
FuzzerInjectionPoint(8);
const v10 = v9.NumberFormat;
FuzzerInjectionPoint(9);
const v11 = v10(v6, v5, constructor, v10, v3);
FuzzerInjectionPoint(10);
try { v11.formatRangeToParts(C1, v6); } catch (e) {}
FuzzerInjectionPoint(11);
const t10 = v9.NumberFormat;
FuzzerInjectionPoint(12);
t10().formatRangeToParts(v3, v3);