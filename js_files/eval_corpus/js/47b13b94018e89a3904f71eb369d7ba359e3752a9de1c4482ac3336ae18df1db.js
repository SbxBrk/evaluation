
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [0.6182625505120285,1.5774907729384202e+308,2.220446049250313e-16,2.0,-484.48892638100665,-870.3993465213839,1000000.0,-1.0,2.0,1000000000.0];
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        (a8 >> a8) - v4;
FuzzerInjectionPoint(5);
        return f0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f5();
FuzzerInjectionPoint(8);
    f5();
FuzzerInjectionPoint(9);
    return f5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
const v14 = f0();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v14, v13, v14);
FuzzerInjectionPoint(15);