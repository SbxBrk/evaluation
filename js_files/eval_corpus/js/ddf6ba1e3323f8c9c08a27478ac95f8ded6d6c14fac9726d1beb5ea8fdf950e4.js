
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array();
FuzzerInjectionPoint(3);
    new Uint8Array();
FuzzerInjectionPoint(4);
    const v11 = new BigInt64Array(451);
FuzzerInjectionPoint(5);
    try { v11.lastIndexOf(451, "W"); } catch (e) {}
FuzzerInjectionPoint(6);
    const v13 = v6.findIndex(f1);
FuzzerInjectionPoint(7);
    v13 - v13;
FuzzerInjectionPoint(8);
    return a2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const t9 = f1(f1);
FuzzerInjectionPoint(11);
const v16 = t9(f1);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(13);
v16();
FuzzerInjectionPoint(14);