
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static {
FuzzerInjectionPoint(3);
        function f2(a3) {
FuzzerInjectionPoint(4);
            arguments[0];
FuzzerInjectionPoint(5);
            arguments[0];
FuzzerInjectionPoint(6);
            return this;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f2();
FuzzerInjectionPoint(9);
        f2(f2);
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(11);
        f2(C0);
FuzzerInjectionPoint(12);
    }

}