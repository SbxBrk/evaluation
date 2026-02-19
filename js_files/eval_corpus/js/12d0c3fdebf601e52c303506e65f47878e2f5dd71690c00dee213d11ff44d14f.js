
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    const v8 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(5);
    const v9 = Math.sign(v8);
FuzzerInjectionPoint(6);
    let v11 = -(v9 - v9);
FuzzerInjectionPoint(7);
    try { C0.n(C0, f2, C0, C0); } catch (e) {}
FuzzerInjectionPoint(8);
    v11--;
FuzzerInjectionPoint(9);
    function f14(a15) {
FuzzerInjectionPoint(10);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        return v8;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f14(v11);
FuzzerInjectionPoint(15);
    return a4;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f2(C0, f2(), C0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2(v19, f2, v19);