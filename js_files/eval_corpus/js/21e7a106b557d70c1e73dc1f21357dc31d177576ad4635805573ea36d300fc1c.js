
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return ([53896,2,16,536870887,2146392764,4294967297,-4294967295]).concat(a1, [-1838,908941924,-61700,268435440,-15,-7920,65536,-4096,-13,37974]).pop();
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f0(f0, f0);
FuzzerInjectionPoint(5);
f0(v7);
FuzzerInjectionPoint(6);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v7, f0);
FuzzerInjectionPoint(8);