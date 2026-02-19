
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    try { new a8(4096, this, a10, a10); } catch (e) {}
FuzzerInjectionPoint(7);
    const v15 = ("undefined").constructor.fromCharCode(a11, 1155870784, F6, a11);
FuzzerInjectionPoint(8);
    v15.normalize().localeCompare(v15);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
F6.toString = f2;
FuzzerInjectionPoint(11);
new F6(F6, -65535, 3953);
FuzzerInjectionPoint(12);