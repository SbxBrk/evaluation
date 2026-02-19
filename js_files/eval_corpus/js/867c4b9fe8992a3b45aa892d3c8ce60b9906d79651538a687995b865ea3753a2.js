
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function F6(a8) {
FuzzerInjectionPoint(6);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    F6.toString = f2;
FuzzerInjectionPoint(9);
    const v10 = constructor();
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
        return v10;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    class C12 extends f11 {

        [F6] = constructor;

    }
FuzzerInjectionPoint(16);
    try { new C12(); } catch (e) {}
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F0();