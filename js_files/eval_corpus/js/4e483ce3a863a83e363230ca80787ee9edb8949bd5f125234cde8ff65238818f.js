
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = ([4294967296,37390,-3,1870039208])[1];
FuzzerInjectionPoint(3);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(4);
    const t3 = ({}).constructor;
FuzzerInjectionPoint(5);
    t3(v6);
FuzzerInjectionPoint(6);
    return a2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(9);
f0(f0, v10, f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v10, v10, f0);
FuzzerInjectionPoint(12);