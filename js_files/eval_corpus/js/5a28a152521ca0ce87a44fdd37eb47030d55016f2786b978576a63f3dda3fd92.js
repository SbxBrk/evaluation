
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
    try { new a6(529400631, this, a8, a8); } catch (e) {}
FuzzerInjectionPoint(8);
    ("undefined").constructor.fromCharCode(1, 529400631, F4, a9).localeCompare(a8, 1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F4(F4, 1, 529400631);
FuzzerInjectionPoint(11);