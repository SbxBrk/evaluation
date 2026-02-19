
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    Object.defineProperty(Int32Array, 11, { writable: true, configurable: true, value: C0 });
FuzzerInjectionPoint(5);
    Int32Array[11] = Array;
FuzzerInjectionPoint(6);
    Int32Array[11] **= 256;
FuzzerInjectionPoint(7);
    return Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();