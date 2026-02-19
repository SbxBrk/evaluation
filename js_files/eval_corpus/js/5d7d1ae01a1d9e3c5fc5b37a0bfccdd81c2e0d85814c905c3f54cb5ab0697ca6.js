
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        const v2 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f3.arguments = f3;
FuzzerInjectionPoint(7);
        v2[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
        const v6 = [1.2415723397903414e+308];
FuzzerInjectionPoint(9);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(10);
            a1[v7] = v7;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        v2 / v6;
FuzzerInjectionPoint(13);
    } catch(e9) {
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(f0);
FuzzerInjectionPoint(21);