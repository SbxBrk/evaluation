
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,-0.0,-2.0,-1.2857757920735924e+308,-1e-15,-2.2250738585072014e-308,NaN,-956.2457521642758,-5.0,1.0];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v4 = v0[Symbol.iterator];
FuzzerInjectionPoint(4);
    try { v4(); } catch (e) {}
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);