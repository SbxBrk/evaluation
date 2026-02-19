
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 1073741824n * ~1073741824n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
C4.valueOf = f0;
FuzzerInjectionPoint(7);
const v7 = ([C4,[]])[1];
FuzzerInjectionPoint(8);
const t6 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(9);
t6().formatRangeToParts(C4, v7);