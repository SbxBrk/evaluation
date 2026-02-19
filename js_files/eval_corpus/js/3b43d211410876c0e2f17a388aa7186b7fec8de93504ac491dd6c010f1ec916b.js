
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = ({}).constructor;
FuzzerInjectionPoint(3);
    return t1(Uint8Array);
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v8 = f1();
FuzzerInjectionPoint(6);
const v9 = f1();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(f1, v9, v8);
FuzzerInjectionPoint(9);