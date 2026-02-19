
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = NaN;
FuzzerInjectionPoint(2);
v1--;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    Int32Array.d = v1;
FuzzerInjectionPoint(5);
    class C5 extends Int32Array {

    }
FuzzerInjectionPoint(7);
    return v1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f3();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(12);
f3();