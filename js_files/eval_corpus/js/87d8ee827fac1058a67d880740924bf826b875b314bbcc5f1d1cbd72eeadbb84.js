
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = 9007199254740992n * ~9007199254740992n;
FuzzerInjectionPoint(3);
    return v3 + v3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C5 {

}
FuzzerInjectionPoint(7);
C5.valueOf = f0;
FuzzerInjectionPoint(8);
const v8 = ([C5,[]])[1];
FuzzerInjectionPoint(9);
const t8 = constructor(f0, constructor, v8, constructor).Intl.NumberFormat;
FuzzerInjectionPoint(10);
t8().formatRangeToParts(C5, v8);