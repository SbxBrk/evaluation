
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
    const v6 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(4);
    return (typeof v5.concat(...v6, ...v6, ...v5, undefined)).length;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0, v10, f0);
FuzzerInjectionPoint(10);