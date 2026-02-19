
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return 9007199254740992n;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C7 {

}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    return f1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f9(a10) {
FuzzerInjectionPoint(10);
    return f9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(C7, Symbol.toPrimitive, { get: f8, set: f9 });
FuzzerInjectionPoint(13);
const t12 = this.Intl.NumberFormat;
FuzzerInjectionPoint(14);
const v17 = t12().formatRange(9007199254740991, C7);
FuzzerInjectionPoint(15);
v17.split(v17, true);