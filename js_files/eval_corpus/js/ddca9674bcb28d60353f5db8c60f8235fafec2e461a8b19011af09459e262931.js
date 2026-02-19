
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    try { a4.apply(Float64Array, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(5);
    return Uint8ClampedArray;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(C2);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();