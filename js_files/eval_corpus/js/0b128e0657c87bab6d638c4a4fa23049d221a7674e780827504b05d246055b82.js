
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(3);
        const v7 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];
FuzzerInjectionPoint(4);
        v7[8] = v7;
FuzzerInjectionPoint(5);
        return a4;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f2(-2.0);
FuzzerInjectionPoint(8);
    return f2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);