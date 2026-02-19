
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    eval();
FuzzerInjectionPoint(3);
    let v6 = -4294967296;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    `source${v6}isExtensible${eval}number`;
FuzzerInjectionPoint(6);
    return f0;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0, f0, f0);
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(11);
v10();
FuzzerInjectionPoint(12);