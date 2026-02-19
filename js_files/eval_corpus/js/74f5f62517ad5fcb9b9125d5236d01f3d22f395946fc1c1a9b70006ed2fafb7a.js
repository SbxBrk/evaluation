
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6, a7, a8, a9) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a6.valueOf = f3;
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(a8, -8370, F4).normalize();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v14 = new F4(F4);
FuzzerInjectionPoint(10);
const t9 = v14.constructor;
FuzzerInjectionPoint(11);
new t9(v14, v14, 56249);
FuzzerInjectionPoint(12);