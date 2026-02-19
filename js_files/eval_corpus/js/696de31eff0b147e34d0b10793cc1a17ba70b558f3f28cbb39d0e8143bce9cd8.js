
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1961696720,9007199254740990,-9054];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = a5 !== a5;
FuzzerInjectionPoint(4);
    arguments[1] = arguments;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f2(1.7976931348623157e+308, v0, 1.7976931348623157e+308);
FuzzerInjectionPoint(8);
f2(v8, 1.7976931348623157e+308, v8);
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(v0, v0, f2);
FuzzerInjectionPoint(11);