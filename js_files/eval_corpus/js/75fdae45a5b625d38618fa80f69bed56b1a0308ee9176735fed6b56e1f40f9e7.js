
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Uint8ClampedArray {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    return 887817.6743419173 + Math.fround(C1);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2(f2(f2, f2, f2), Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2();