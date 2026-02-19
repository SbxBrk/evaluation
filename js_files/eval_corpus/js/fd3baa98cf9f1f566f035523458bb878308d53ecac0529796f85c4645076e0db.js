
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a2;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
    a6.f = a6;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f7() {
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f8(a9) {
FuzzerInjectionPoint(12);
    const v10 = [-209.58378861523784,3.9229025617971978,1.7853477203613435e+308,-1000000000000.0,-Infinity,-528.872283168871];
FuzzerInjectionPoint(13);
    v10[4] = v10;
FuzzerInjectionPoint(14);
    return a9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
Object.defineProperty(f3, "f", { get: f7, set: f8 });
FuzzerInjectionPoint(17);
const v11 = f3(f0, f3, f3);
FuzzerInjectionPoint(18);
const v12 = f3(f0, v11, v11);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(v12, f0, f3);
FuzzerInjectionPoint(21);