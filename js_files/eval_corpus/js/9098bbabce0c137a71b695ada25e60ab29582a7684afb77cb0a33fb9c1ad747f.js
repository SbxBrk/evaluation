
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    try { a4["valueOf"](); } catch (e) {}
FuzzerInjectionPoint(6);
    return -2.2250738585072014e-308;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
F1.valueOf = f3;
FuzzerInjectionPoint(9);
for (let i = 0; i < 100; i++) {
FuzzerInjectionPoint(10);
    ~F1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
([Date,-2.2250738585072014e-308]).toSorted(f3);
FuzzerInjectionPoint(13);