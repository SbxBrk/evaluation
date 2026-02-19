
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    const v5 = new C4();
FuzzerInjectionPoint(5);
    function f6(a7) {
FuzzerInjectionPoint(6);
        try { a7(a2); } catch (e) {}
FuzzerInjectionPoint(7);
        return a2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v5.constructor = f6;
FuzzerInjectionPoint(10);
    const t9 = v5.constructor;
FuzzerInjectionPoint(11);
    const v10 = new t9();
FuzzerInjectionPoint(12);
    const t11 = v10.constructor.bind(a2, a1);
FuzzerInjectionPoint(13);
    t11();
FuzzerInjectionPoint(14);
    return f0;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
const v15 = f0();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0(f0, v15, v15);