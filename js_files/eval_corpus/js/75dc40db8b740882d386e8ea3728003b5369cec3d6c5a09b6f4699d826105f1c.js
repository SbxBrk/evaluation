
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = {};
FuzzerInjectionPoint(3);
    const v5 = `bigint${v4}-2${v4}x4Mx`;
FuzzerInjectionPoint(4);
    class C6 {

    }
FuzzerInjectionPoint(6);
    C6.constructor;
FuzzerInjectionPoint(7);
    v5.italics();
FuzzerInjectionPoint(8);
    return f0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v10 = f0();
FuzzerInjectionPoint(12);
gc();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v10, v10, v10);