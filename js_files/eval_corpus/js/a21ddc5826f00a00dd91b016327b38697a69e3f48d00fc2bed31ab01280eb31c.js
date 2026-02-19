
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
    } catch(e1) {
FuzzerInjectionPoint(5);
        switch (1000000000.0) {

            case 1000000000.0:
FuzzerInjectionPoint(7);
                break;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    } finally {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(15);
f0();