
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
        class C5 {

        }
FuzzerInjectionPoint(5);
        class C6 {

        }
FuzzerInjectionPoint(7);
        const t6 = [C6];
FuzzerInjectionPoint(8);
        t6[2145] = C5;
FuzzerInjectionPoint(9);
        return f1;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
    return f1(f1, f0, f0);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();