
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigUint64Array();
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try { a4(a5, v1); } catch (e) {}
FuzzerInjectionPoint(4);
    try { Math.expm1(Math); } catch (e) {}
FuzzerInjectionPoint(5);
    const v12 = Math.sign(887817.6743419173 ^ Int32Array);
FuzzerInjectionPoint(6);
    const v14 = [-4096,6,977938630,35991,536870887];
FuzzerInjectionPoint(7);
    v14[3];
FuzzerInjectionPoint(8);
    v14[7] = -9007199254740992;
FuzzerInjectionPoint(9);
    const v16 = { e: v12 };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v17 = f3(f3);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(v17, Int32Array, v17);
FuzzerInjectionPoint(14);