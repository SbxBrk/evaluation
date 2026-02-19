
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    #g;

    constructor(a2, a3) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            a2.#g;
FuzzerInjectionPoint(6);
        } catch(e5) {
FuzzerInjectionPoint(7);
            function f6(a7, a8, a9) {
FuzzerInjectionPoint(8);
                function f10(a11, a12, a13) {
FuzzerInjectionPoint(9);
                    return a9;
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                f10.call(e5);
FuzzerInjectionPoint(12);
                return this;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f6();
FuzzerInjectionPoint(15);
            f6();
FuzzerInjectionPoint(16);
            %OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
            f6();
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C0(C0, C0);