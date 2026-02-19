
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        class C2 {

            #a;

        }
FuzzerInjectionPoint(6);
        return C2;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
    f1();
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();