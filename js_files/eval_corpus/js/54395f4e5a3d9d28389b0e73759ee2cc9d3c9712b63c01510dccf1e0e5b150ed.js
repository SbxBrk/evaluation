
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    ("63515").constructor.fromCodePoint("63515");
FuzzerInjectionPoint(3);
    const v7 = new Int32Array();
FuzzerInjectionPoint(4);
    Uint16Array.apply(Uint8ClampedArray, v7);
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(8);
class C12 {

    constructor(a14, a15) {
FuzzerInjectionPoint(10);
        const v16 = this.e;
FuzzerInjectionPoint(11);
        try { v16(); } catch (e) {}
FuzzerInjectionPoint(12);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
    }

    e = f0;

}
FuzzerInjectionPoint(16);
new C12();
FuzzerInjectionPoint(17);
new C12();