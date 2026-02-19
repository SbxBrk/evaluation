
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 835;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = a4 >>> a4;
FuzzerInjectionPoint(4);
    v0 = v5;
FuzzerInjectionPoint(5);
    return { g: v5 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v7 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v7, f1, v7);
FuzzerInjectionPoint(11);