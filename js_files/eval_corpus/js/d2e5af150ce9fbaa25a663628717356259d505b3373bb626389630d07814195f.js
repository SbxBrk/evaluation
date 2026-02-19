
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = a4 >>> a4;
FuzzerInjectionPoint(3);
    const v6 = v5 * v5;
FuzzerInjectionPoint(4);
    function F7(a9, a10) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v11 = new F7(v6, F7);
FuzzerInjectionPoint(8);
    v11.e = v11;
FuzzerInjectionPoint(9);
    return v5;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1();
FuzzerInjectionPoint(12);
f1(v12, f1, 268435456);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(268435456, v12, v12);
FuzzerInjectionPoint(15);