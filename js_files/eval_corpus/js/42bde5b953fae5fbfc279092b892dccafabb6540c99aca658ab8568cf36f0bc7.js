
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        arguments.e = arguments;
FuzzerInjectionPoint(4);
        try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(5);
        return arguments;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return f2(f2, a1, f2.apply());
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f0(f0);
FuzzerInjectionPoint(10);
f0(v11);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v11);
FuzzerInjectionPoint(13);