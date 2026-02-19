
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Set {

        valueOf(a4, a5, a6, a7) {
FuzzerInjectionPoint(4);
            super.size;
FuzzerInjectionPoint(5);
        }

    }
FuzzerInjectionPoint(7);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
        a13.caller = a13;
FuzzerInjectionPoint(9);
        const v16 = Array();
FuzzerInjectionPoint(10);
        v16[103] = -1000.0;
FuzzerInjectionPoint(11);
        try { v16.forEach(a13); } catch (e) {}
FuzzerInjectionPoint(12);
        v16[103] = -0.0;
FuzzerInjectionPoint(13);
        return f10;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f10(f10, f10, f10(f10, f10, f10));
FuzzerInjectionPoint(16);
    try { undefined.valueOf(); } catch (e) {}
FuzzerInjectionPoint(17);
    return f10;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C23 {

    constructor(a25, a26) {
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
        f0();
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C23(f0, f0);
FuzzerInjectionPoint(26);
new C23();