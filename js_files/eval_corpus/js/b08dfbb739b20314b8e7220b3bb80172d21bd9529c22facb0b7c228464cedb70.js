
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v3 = 9007199254740992n * ~9007199254740992n;
FuzzerInjectionPoint(3);
    v3++;
FuzzerInjectionPoint(4);
    return v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C5 {

}
FuzzerInjectionPoint(8);
C5.valueOf = f0;
FuzzerInjectionPoint(9);
const v6 = [];
FuzzerInjectionPoint(10);
const v7 = [C5,v6];
FuzzerInjectionPoint(11);
const v8 = v7[1];
FuzzerInjectionPoint(12);
const t10 = constructor(constructor, v7, f0).Intl.NumberFormat;
FuzzerInjectionPoint(13);
t10(v6).formatRangeToParts(C5, v8);