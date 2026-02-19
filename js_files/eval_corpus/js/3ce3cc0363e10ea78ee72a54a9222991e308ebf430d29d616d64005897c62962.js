
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    return 1628;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    a7.valueOf = f3;
FuzzerInjectionPoint(9);
    ("undefined").constructor.fromCharCode(a9, 4294967296, F5, a10, 4294967296).normalize();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v15 = new F5(F5);
FuzzerInjectionPoint(12);
const t11 = v15.constructor;
FuzzerInjectionPoint(13);
new t11(C1, F5, F5, 56249);