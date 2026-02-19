
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        return a1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Object.defineProperty(C4, "length", { get: f5 });
FuzzerInjectionPoint(8);
    return C4.bind(f0, f0, f5, a3, a1);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v7 = f0();
FuzzerInjectionPoint(11);
const v8 = f0(f0, v7, v7);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0(v8, f0, v8);