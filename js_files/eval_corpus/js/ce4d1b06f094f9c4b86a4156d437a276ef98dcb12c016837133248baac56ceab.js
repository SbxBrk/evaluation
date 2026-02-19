
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    Int32Array.d = 0.6718711414846802;
FuzzerInjectionPoint(3);
    function f3() {
FuzzerInjectionPoint(4);
        return f3;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C4 extends f3 {

        #a = f3;

    }
FuzzerInjectionPoint(9);
    return f3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();