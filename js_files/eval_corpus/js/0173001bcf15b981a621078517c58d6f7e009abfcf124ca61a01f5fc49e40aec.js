
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,1,-4294967296];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        a3[1] = a3;
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2(f1);
FuzzerInjectionPoint(8);
    return f2(v0);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);