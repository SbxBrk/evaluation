
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return 9007199254740992n * ~9007199254740992n;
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
const v9 = constructor(f0, constructor, constructor, constructor);
FuzzerInjectionPoint(9);
const v11 = v9.Intl.NumberFormat;
FuzzerInjectionPoint(10);
v11(v9, v11, C4, v11).formatRangeToParts(C4, v7);