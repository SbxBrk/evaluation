
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a5.valueOf = f2;
FuzzerInjectionPoint(7);
    ("undefined").constructor.fromCharCode(a7, -660874168, F3).normalize();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
new F3(F3);
FuzzerInjectionPoint(10);