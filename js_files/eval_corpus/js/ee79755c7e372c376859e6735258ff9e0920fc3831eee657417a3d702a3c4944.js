
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a5.constructor();
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f7(a8) {
FuzzerInjectionPoint(8);
    return f7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f9(a10) {
FuzzerInjectionPoint(11);
    const v13 = constructor().Intl;
FuzzerInjectionPoint(12);
    const v14 = v13.DurationFormat;
FuzzerInjectionPoint(13);
    v14.years = f7;
FuzzerInjectionPoint(14);
    const v15 = new v14(v13);
FuzzerInjectionPoint(15);
    v15.format(v14);
FuzzerInjectionPoint(16);
    return f9;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
C0.constructor = f9;
FuzzerInjectionPoint(19);
new F1(C0, C0, C0);