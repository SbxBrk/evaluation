
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = (-2.220446049250313e-16).constructor;
FuzzerInjectionPoint(3);
    const v7 = t1().constructor;
FuzzerInjectionPoint(4);
    let v9 = ([-1000000.0]).reduceRight(v7);
FuzzerInjectionPoint(5);
    v9--;
FuzzerInjectionPoint(6);
    return -2.220446049250313e-16;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);