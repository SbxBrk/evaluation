
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v2 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(4);
        const v3 = [1.2415723397903414e+308];
FuzzerInjectionPoint(5);
        for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
            a1["p" + v4] = v4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v2 / (946.0788051493657 << v3);
FuzzerInjectionPoint(9);
    } catch(e10) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);