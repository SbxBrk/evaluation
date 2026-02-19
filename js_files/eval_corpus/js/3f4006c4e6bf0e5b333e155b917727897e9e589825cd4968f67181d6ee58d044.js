
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = NaN;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    Int32Array.d = v0;
FuzzerInjectionPoint(5);
    class C4 extends Int32Array {

    }
FuzzerInjectionPoint(7);
    return f2;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();