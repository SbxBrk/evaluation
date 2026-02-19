
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = 9007199254740992n;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    return v1 * ~v1;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
C5.valueOf = f0;
FuzzerInjectionPoint(9);
const v8 = ([C5,[]])[1];
FuzzerInjectionPoint(10);
const v10 = constructor();
FuzzerInjectionPoint(11);
const v12 = v10.Intl.NumberFormat;
FuzzerInjectionPoint(12);
v12(v10, v12).formatRangeToParts(C5, v8);