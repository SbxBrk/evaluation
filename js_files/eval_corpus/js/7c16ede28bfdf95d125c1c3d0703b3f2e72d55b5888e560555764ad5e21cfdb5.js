
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 9007199254740992n;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    v1++;
FuzzerInjectionPoint(5);
    return v1 * ~v1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C6 {

}
FuzzerInjectionPoint(9);
C6.valueOf = f0;
FuzzerInjectionPoint(10);
const v7 = [];
FuzzerInjectionPoint(11);
const v9 = ([C6,v7])[1];
FuzzerInjectionPoint(12);
const t11 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(13);
t11(v9, constructor, C6, v7, v7).formatRangeToParts(C6, v9);