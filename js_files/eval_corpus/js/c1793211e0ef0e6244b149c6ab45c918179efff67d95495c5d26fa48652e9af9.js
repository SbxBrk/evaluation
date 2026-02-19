
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    a4.a;
FuzzerInjectionPoint(3);
    return BigUint64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
constructor.toString = f2;
FuzzerInjectionPoint(6);
const t5 = constructor().Intl.PluralRules;
FuzzerInjectionPoint(7);
const v9 = new t5();
FuzzerInjectionPoint(8);
try { v9.selectRange(BigUint64Array, constructor); } catch (e) {}
FuzzerInjectionPoint(9);