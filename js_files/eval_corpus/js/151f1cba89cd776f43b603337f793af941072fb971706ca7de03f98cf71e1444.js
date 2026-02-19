
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C1 {

    }
FuzzerInjectionPoint(4);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
        Math.max(C1);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2();
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();