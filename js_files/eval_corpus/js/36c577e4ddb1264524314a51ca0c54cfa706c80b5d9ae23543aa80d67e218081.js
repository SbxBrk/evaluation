
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    Int32Array[11] = Array;
FuzzerInjectionPoint(5);
    Int32Array[11] **= 256;
FuzzerInjectionPoint(6);
    return Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(C1);