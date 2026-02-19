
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
                a13[2147483647];
FuzzerInjectionPoint(8);
                arguments[1073741824] = arguments;
FuzzerInjectionPoint(9);
                return C10;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f11(C10, C10);
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f11);
FuzzerInjectionPoint(13);
            return f11;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f7(a4, C1);
FuzzerInjectionPoint(16);
        f7();
FuzzerInjectionPoint(17);
        f7();
FuzzerInjectionPoint(18);
        super();
FuzzerInjectionPoint(19);
    }

}
FuzzerInjectionPoint(21);
new C1(C1, Date, C1, C1);