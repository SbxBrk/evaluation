
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = ("63515").constructor;
FuzzerInjectionPoint(3);
    const v5 = new v4();
FuzzerInjectionPoint(4);
    Uint16Array.apply(Uint8ClampedArray, v5);
FuzzerInjectionPoint(5);
    return v4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(8);
class C10 {

    constructor(a12, a13) {
FuzzerInjectionPoint(10);
        const v14 = this.e;
FuzzerInjectionPoint(11);
        try { v14(); } catch (e) {}
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
    }

    e = f0;

}
FuzzerInjectionPoint(16);
const v16 = new C10(C10, f0);
FuzzerInjectionPoint(17);
new C10(v16, v16);