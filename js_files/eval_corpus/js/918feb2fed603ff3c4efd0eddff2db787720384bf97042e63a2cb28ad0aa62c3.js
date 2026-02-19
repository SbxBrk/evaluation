
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return 1628;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F6(a8, a9, a10, a11) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a8.valueOf = f1;
FuzzerInjectionPoint(7);
    try { new a8(4096, this, a10, a10); } catch (e) {}
FuzzerInjectionPoint(8);
    const v16 = ("undefined").constructor.fromCharCode(1, 4294967296, F6, a11);
FuzzerInjectionPoint(9);
    v16.strike().small(this, v16, a9, 3953).normalize();
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
new F6(F6, 268435456, 3953);
FuzzerInjectionPoint(12);