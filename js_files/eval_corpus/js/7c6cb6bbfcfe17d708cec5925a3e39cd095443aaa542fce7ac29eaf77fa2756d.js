
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

    static {
FuzzerInjectionPoint(5);
        function f3(a4) {
FuzzerInjectionPoint(6);
            arguments[0];
FuzzerInjectionPoint(7);
            [-9223372036854775807,9007199254740990];
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f3(f3(C0));
FuzzerInjectionPoint(10);
        %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
        f3();
FuzzerInjectionPoint(12);
    }

}