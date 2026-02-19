
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
    const v5 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(4);
    return v4.concat(...v5, ...v5, ...v4);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(7);
const v8 = f0(v7, v7, v7);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(v8, v8, v8);
FuzzerInjectionPoint(10);