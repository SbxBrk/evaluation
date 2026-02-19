
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        return arguments;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    Reflect.construct(f3, f3(f0, arguments, f0, a1));
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v12 = f0(f0(f0));
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(v12);
FuzzerInjectionPoint(11);