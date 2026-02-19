
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        return 256 instanceof Uint8ClampedArray;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = f5();
FuzzerInjectionPoint(6);
    f5();
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0();
FuzzerInjectionPoint(10);
const v12 = f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11, v12, f0);
FuzzerInjectionPoint(13);