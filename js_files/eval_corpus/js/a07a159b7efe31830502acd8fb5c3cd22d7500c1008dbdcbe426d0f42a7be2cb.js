
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(3);
    const v4 = [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974];
FuzzerInjectionPoint(4);
    return v3.concat(v4, v4, v3, v4.flat(a2)).pop();
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f0(f0(f0, f0), f0);
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);