
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        function f7(a8, a9) {
FuzzerInjectionPoint(4);
            class C10 {

            }
FuzzerInjectionPoint(6);
            function f11(a12, a13) {
FuzzerInjectionPoint(7);
                a13.toString;
FuzzerInjectionPoint(8);
                a13[2147483647];
FuzzerInjectionPoint(9);
                return C1;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f11(C10, C10);
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(13);
            return this;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f7(f7(), f7());
FuzzerInjectionPoint(16);
        super();
FuzzerInjectionPoint(17);
    }

}
FuzzerInjectionPoint(19);
new C1(Date, Date, C1, Date);
FuzzerInjectionPoint(20);
new C1();