
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = NaN;
FuzzerInjectionPoint(2);
v2++;
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    Int32Array.d = v2;
FuzzerInjectionPoint(5);
    class C6 extends Int32Array {

    }
FuzzerInjectionPoint(7);
    if (Int8Array == 0) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    return C6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%PrepareFunctionForOptimization(f4);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(14);
f4();