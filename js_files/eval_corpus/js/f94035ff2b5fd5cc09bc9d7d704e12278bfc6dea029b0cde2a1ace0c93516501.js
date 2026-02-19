
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9223372036854775807];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    return 9007199254740992n;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
class C4 {

}
FuzzerInjectionPoint(8);
C4.valueOf = f2;
FuzzerInjectionPoint(9);
const v5 = [];
FuzzerInjectionPoint(10);
const v7 = ([C4,v5])[1];
FuzzerInjectionPoint(11);
const v8 = v7.push(v1);
FuzzerInjectionPoint(12);
const v12 = constructor(constructor, C4).Intl.NumberFormat;
FuzzerInjectionPoint(13);
v12(f2, v5, v8, v12).formatRangeToParts(C4, v7);