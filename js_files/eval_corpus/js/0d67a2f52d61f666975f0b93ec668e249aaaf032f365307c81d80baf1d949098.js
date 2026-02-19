
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const t1 = (-2.220446049250313e-16).constructor;
FuzzerInjectionPoint(3);
    const v8 = t1().constructor;
FuzzerInjectionPoint(4);
    const v9 = [-1000000.0];
FuzzerInjectionPoint(5);
    v9.push(Int16Array);
FuzzerInjectionPoint(6);
    v9.reduceRight(v8);
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = f2(f2, -2.220446049250313e-16, Int16Array);
FuzzerInjectionPoint(10);
const v13 = f2(f2, f2, v12);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(v12, v12, v13);
FuzzerInjectionPoint(13);