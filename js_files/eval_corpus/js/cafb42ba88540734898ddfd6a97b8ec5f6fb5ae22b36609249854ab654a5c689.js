
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a5--;
FuzzerInjectionPoint(3);
    const v7 = a5 >>> a5;
FuzzerInjectionPoint(4);
    v7 != v7;
FuzzerInjectionPoint(5);
    return { [2]: 268435456 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v10 = f2();
FuzzerInjectionPoint(8);
const v11 = f2();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(10);
f2(268435456, v10, v11);
FuzzerInjectionPoint(11);