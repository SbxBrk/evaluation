
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v1 = NaN;
FuzzerInjectionPoint(3);
    v1++;
FuzzerInjectionPoint(4);
    Int32Array.d = v1;
FuzzerInjectionPoint(5);
    class C4 extends Int32Array {

    }
FuzzerInjectionPoint(7);
    return C4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
%PrepareFunctionForOptimization(f0);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(12);
f0();