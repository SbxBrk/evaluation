
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 9007199254740992n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
C3.valueOf = f1;
FuzzerInjectionPoint(7);
const v4 = [];
FuzzerInjectionPoint(8);
v4.push(2.220446049250313e-16);
FuzzerInjectionPoint(9);
const v7 = ([C3,v4])[1];
FuzzerInjectionPoint(10);
const t7 = constructor(C3).Intl.NumberFormat;
FuzzerInjectionPoint(11);
t7().formatRangeToParts(C3, v7);