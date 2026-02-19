
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C4 {

    n(a6, a7) {
FuzzerInjectionPoint(6);
        a7.toString = f0;
FuzzerInjectionPoint(7);
        Int32Array[1] = a7;
FuzzerInjectionPoint(8);
        Int32Array.raw = Int32Array;
FuzzerInjectionPoint(9);
        ("63515").constructor.raw(Int32Array);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v12 = new C4();
FuzzerInjectionPoint(13);
try { v12.n(C4, v12); } catch (e) {}