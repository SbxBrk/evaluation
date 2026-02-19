
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a4 !== a4;
FuzzerInjectionPoint(3);
    arguments[1] = arguments;
FuzzerInjectionPoint(4);
    return a4;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f1(1.7976931348623157e+308, 1.7976931348623157e+308, 1.7976931348623157e+308);
FuzzerInjectionPoint(7);
const v8 = f1(v7, 1.7976931348623157e+308, 1.7976931348623157e+308);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v8, v7, v7);
FuzzerInjectionPoint(10);