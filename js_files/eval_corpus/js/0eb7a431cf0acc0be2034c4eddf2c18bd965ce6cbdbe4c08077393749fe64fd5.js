
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(?:a{5,1000000}){3,1000000}?/usgy;
FuzzerInjectionPoint(2);
const v1 = [257,685611710];
FuzzerInjectionPoint(3);
function f3(a4) {
FuzzerInjectionPoint(4);
    Number["isInteger"](v0, 0.7411365311061497, v0, ...v1);
FuzzerInjectionPoint(5);
    return Number;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f3(v0);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);