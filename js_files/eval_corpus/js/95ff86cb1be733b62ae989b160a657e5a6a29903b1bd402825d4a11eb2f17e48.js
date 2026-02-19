
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 9007199254740992n;
FuzzerInjectionPoint(3);
    v2++;
FuzzerInjectionPoint(4);
    return v2 * 4294967297n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
C5.valueOf = f1;
FuzzerInjectionPoint(9);
const v8 = ([C5,[]])[1];
FuzzerInjectionPoint(10);
const v12 = constructor().Intl.NumberFormat;
FuzzerInjectionPoint(11);
v12(4294967297n, v12).formatRangeToParts(C5, v8);