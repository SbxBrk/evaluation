
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        function f3() {
FuzzerInjectionPoint(4);
            ("HJm").startsWith("HJm");
FuzzerInjectionPoint(5);
            return f3;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const t6 = f3();
FuzzerInjectionPoint(8);
        t6();
FuzzerInjectionPoint(9);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
        f3();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C0();
FuzzerInjectionPoint(14);
new C0();