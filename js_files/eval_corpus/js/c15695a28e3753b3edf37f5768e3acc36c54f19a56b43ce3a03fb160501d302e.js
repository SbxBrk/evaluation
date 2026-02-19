
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
    try { v6.getUint8(); } catch (e) {}
FuzzerInjectionPoint(5);
    return ArrayBuffer;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v8 = f0(f0, f0);
FuzzerInjectionPoint(8);
class C9 {

    constructor(a11, a12) {
FuzzerInjectionPoint(10);
        const v13 = f0(a11, a12);
FuzzerInjectionPoint(11);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
        f0(v8, v13);
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v15 = new C9(f0, v8);
FuzzerInjectionPoint(16);
new C9(v15, v15);