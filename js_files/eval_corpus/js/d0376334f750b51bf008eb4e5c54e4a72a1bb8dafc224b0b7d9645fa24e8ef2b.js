
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5, a6, a7) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    ("undefined").constructor.fromCharCode(688261335, 2393, F2).normalize();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f13(a14, a15) {
FuzzerInjectionPoint(6);
    return 3953;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F2.toString = f13;
FuzzerInjectionPoint(9);
new F2();
FuzzerInjectionPoint(10);