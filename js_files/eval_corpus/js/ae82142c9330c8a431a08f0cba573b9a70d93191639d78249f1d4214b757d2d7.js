
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (11) {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        let v5;
FuzzerInjectionPoint(4);
        try { v5 = Math.acosh(a3); } catch (e) {}
FuzzerInjectionPoint(5);
        Math.min(Math, v5 >>> v5);
FuzzerInjectionPoint(6);
        return 11;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = f1(11, 11);
FuzzerInjectionPoint(9);
    class C9 {

        constructor(a11, a12) {
FuzzerInjectionPoint(11);
            a12();
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
            f1();
FuzzerInjectionPoint(14);
        }

    }
FuzzerInjectionPoint(16);
    new C9(v8, f1);
FuzzerInjectionPoint(17);
}