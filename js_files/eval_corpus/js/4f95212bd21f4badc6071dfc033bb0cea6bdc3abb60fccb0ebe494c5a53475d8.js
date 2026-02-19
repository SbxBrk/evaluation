
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    eval();
FuzzerInjectionPoint(4);
    let v7 = -4294967296;
FuzzerInjectionPoint(5);
    v7--;
FuzzerInjectionPoint(6);
    `source${v7}isExtensible${eval}number`;
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(10);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(v11);
FuzzerInjectionPoint(12);
v11(v10, v10, f0);
FuzzerInjectionPoint(13);