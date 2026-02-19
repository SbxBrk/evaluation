
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = NaN;
FuzzerInjectionPoint(2);
v1++;
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    Int32Array[2] = Int32Array;
FuzzerInjectionPoint(5);
    Int32Array.d = v1;
FuzzerInjectionPoint(6);
    class C5 extends Int32Array {

    }
FuzzerInjectionPoint(8);
    return -1000000.0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
%PrepareFunctionForOptimization(f3);
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();