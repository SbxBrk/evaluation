
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (11) {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            Math.min(a5);
FuzzerInjectionPoint(5);
            return f4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4(f4);
FuzzerInjectionPoint(8);
        f4();
FuzzerInjectionPoint(9);
        return a3;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v10 = f1(f1, 11);
FuzzerInjectionPoint(12);
    class C11 {

        constructor(a13, a14) {
FuzzerInjectionPoint(14);
            a14();
FuzzerInjectionPoint(15);
            %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
            f1(a14, this);
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    new C11(v10, f1);
FuzzerInjectionPoint(20);
}