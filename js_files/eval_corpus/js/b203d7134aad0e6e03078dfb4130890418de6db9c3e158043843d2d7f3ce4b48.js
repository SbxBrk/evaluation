
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    ([3.0,-4.0,1.7976931348623157e+308,-1.0,-7.081833756406592]).findIndex(Array);
FuzzerInjectionPoint(3);
    return f0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f0();
FuzzerInjectionPoint(6);
const v8 = f0();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(8);
f0(v8, f0, v7);
FuzzerInjectionPoint(9);