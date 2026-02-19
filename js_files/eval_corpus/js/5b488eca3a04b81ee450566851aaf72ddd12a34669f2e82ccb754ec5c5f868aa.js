
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2.2250738585072014e-308,-0.0,-2.0,-1.2857757920735924e+308,-1e-15,-2.2250738585072014e-308,NaN,-956.2457521642758,-5.0,1.0];
FuzzerInjectionPoint(2);
v1[536870888] = 11;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v5 = v1[Symbol.iterator];
FuzzerInjectionPoint(5);
    try { v5(Symbol, Symbol, v1, Symbol, 11); } catch (e) {}
FuzzerInjectionPoint(6);
    return f2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);