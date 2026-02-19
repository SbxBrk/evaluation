
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array();
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    return ("o").indexOf(a4, v2.byteLength);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3(Float64Array);
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);