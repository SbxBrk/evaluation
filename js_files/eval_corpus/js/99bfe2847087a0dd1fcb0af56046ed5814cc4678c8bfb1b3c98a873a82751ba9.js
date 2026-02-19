
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,1000000000.0,-5.0,6.261524133049903e+307,0.46321010307484656,1.2548925668108168,1000000000000.0];
FuzzerInjectionPoint(2);
const v2 = {};
FuzzerInjectionPoint(3);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
    let [v7] = v0;
FuzzerInjectionPoint(5);
    Math.sinh(a6);
FuzzerInjectionPoint(6);
    return v7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = f3(Float64Array, v0, f3());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(10);
f3(v11, Float64Array, v2);
FuzzerInjectionPoint(11);