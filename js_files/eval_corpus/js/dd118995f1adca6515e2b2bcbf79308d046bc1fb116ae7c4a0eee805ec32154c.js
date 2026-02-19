
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(3);
    class C3 extends Int32Array {

    }
FuzzerInjectionPoint(5);
    return 0.6718711414846802;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();