
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
            const v7 = /abc?/musg;
FuzzerInjectionPoint(5);
            const v8 = /W/dsgi;
FuzzerInjectionPoint(6);
            function f9(a10, a11) {
FuzzerInjectionPoint(7);
                return eval();
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            f9(v8);
FuzzerInjectionPoint(10);
            f9(v7);
FuzzerInjectionPoint(11);
            return C0;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v16 = f3();
FuzzerInjectionPoint(14);
        const v17 = f3(v16, v16, a2);
FuzzerInjectionPoint(15);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
        f3(v17, this, v17);
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C0();