
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C2 extends C0 {

    constructor(a4, a5) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                0.4834352848245377 >= this;
FuzzerInjectionPoint(9);
            } catch(e8) {
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return 0.4834352848245377;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
        f6();
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C2(0.4834352848245377, C2);
FuzzerInjectionPoint(18);
new C2(C0, C0);