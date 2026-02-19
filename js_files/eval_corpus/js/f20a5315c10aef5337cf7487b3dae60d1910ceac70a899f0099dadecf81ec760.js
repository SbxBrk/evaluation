
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 15;
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            class C9 {

            }
FuzzerInjectionPoint(7);
            v0++;
FuzzerInjectionPoint(8);
            function f11(a12) {
FuzzerInjectionPoint(9);
                return C9;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return f5;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
        f5(v0, v0, this);
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1();
FuzzerInjectionPoint(18);
new C1();