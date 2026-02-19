
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = a3 >>> a3;
FuzzerInjectionPoint(3);
    v4--;
FuzzerInjectionPoint(4);
    `-131369377${a2}13634`;
FuzzerInjectionPoint(5);
    return a1;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f0(f0, f0, f0);
FuzzerInjectionPoint(8);
f0(f0, v7, v7);
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);