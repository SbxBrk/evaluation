
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    class C3 {

    }
FuzzerInjectionPoint(4);
    const v5 = 64 - 64;
FuzzerInjectionPoint(5);
    function f6() {
FuzzerInjectionPoint(6);
        eval(v5);
FuzzerInjectionPoint(7);
        return 0.6718711414846802;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();