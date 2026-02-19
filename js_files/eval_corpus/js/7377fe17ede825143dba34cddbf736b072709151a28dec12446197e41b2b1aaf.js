
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [NaN,2.4732020277908566e+307,1000000000000.0,3.0,-2.3179877782357057,-355.1831681300266,-2.220446049250313e-16];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = { __proto__: v0, [4]: a3 };
FuzzerInjectionPoint(4);
    v6.includes();
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(f2(4, f2, 4), 4, 4);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);