
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = a3 >>> a5;
FuzzerInjectionPoint(3);
    v6 != v6;
FuzzerInjectionPoint(4);
    return {};
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f2();
FuzzerInjectionPoint(7);
const v10 = f2(3.730252844714066e+307, 568930097n, v9);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(v9, v10, v9);
FuzzerInjectionPoint(10);