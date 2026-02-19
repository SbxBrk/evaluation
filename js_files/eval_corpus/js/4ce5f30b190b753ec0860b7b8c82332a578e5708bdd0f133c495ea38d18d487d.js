
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = Array(Array);
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    function f7(a8) {
FuzzerInjectionPoint(7);
        return f7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
        f7 * 23588;
FuzzerInjectionPoint(11);
        return a12;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    try { v5(); } catch (e) {}
FuzzerInjectionPoint(14);
    class C16 {

    }
FuzzerInjectionPoint(16);
    try { C16.apply(F0, C16); } catch (e) {}
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(21);
f6();