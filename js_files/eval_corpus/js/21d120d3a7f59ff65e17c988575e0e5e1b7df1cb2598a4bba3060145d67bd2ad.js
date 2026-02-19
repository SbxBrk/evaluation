
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = { 257: F0 };
FuzzerInjectionPoint(6);
    return F0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f5() {
FuzzerInjectionPoint(9);
    function f6(a7, a8, a9, a10) {
FuzzerInjectionPoint(10);
        try { a8(); } catch (e) {}
FuzzerInjectionPoint(11);
        return f6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6(-2.0, f2);
FuzzerInjectionPoint(14);
    f6();
FuzzerInjectionPoint(15);
    return f6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);