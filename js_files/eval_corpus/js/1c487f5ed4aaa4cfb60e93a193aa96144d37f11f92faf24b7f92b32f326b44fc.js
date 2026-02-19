
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    n(a2, a3) {
FuzzerInjectionPoint(3);
        Int32Array.raw = Int32Array;
FuzzerInjectionPoint(4);
        const v6 = ("63515").constructor;
FuzzerInjectionPoint(5);
        function f7(a8) {
FuzzerInjectionPoint(6);
            return this.parseInt();
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        v6[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(9);
        v6.raw(Int32Array, v6);
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v14 = new C0();
FuzzerInjectionPoint(13);
try { v14.n(C0, v14); } catch (e) {}