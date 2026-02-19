
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    ({}).constructor.hasOwn(3);
FuzzerInjectionPoint(3);
    const v10 = new Uint8Array();
FuzzerInjectionPoint(4);
    v10[268435441] %= 9;
FuzzerInjectionPoint(5);
    return 9;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v11 = f1();
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(v11, f1, f1);
FuzzerInjectionPoint(11);