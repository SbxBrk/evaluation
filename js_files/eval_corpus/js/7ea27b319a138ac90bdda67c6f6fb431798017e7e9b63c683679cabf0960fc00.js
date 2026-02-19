
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2 = ~9007199254740992n;
FuzzerInjectionPoint(3);
    v2--;
FuzzerInjectionPoint(4);
    v2--;
FuzzerInjectionPoint(5);
    return 9007199254740992n * v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C6 {

}
FuzzerInjectionPoint(9);
C6.valueOf = f0;
FuzzerInjectionPoint(10);
const v8 = [C6,[]];
FuzzerInjectionPoint(11);
const v9 = v8[1];
FuzzerInjectionPoint(12);
const t10 = constructor(constructor, v8, v8).Intl.NumberFormat;
FuzzerInjectionPoint(13);
t10().formatRangeToParts(C6, v9);