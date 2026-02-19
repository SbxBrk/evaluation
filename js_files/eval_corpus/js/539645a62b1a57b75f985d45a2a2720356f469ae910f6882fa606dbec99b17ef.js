
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float64Array {

    valueOf(a3, a4, a5) {
FuzzerInjectionPoint(3);
        super.byteLength >>>= a4;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v6 = new C1();
FuzzerInjectionPoint(7);
const v7 = v6.valueOf;
FuzzerInjectionPoint(8);
try { v7(); } catch (e) {}