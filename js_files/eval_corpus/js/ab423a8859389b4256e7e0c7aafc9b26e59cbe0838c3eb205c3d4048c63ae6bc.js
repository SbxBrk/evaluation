
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    try { C4.apply(Int32Array, f3); } catch (e) {}
FuzzerInjectionPoint(8);
    return Int32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(Int32Array);
FuzzerInjectionPoint(11);
f1(f1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
f1(f1);