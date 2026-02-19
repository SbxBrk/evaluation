
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint8Array {

    valueOf(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        super[1024] = 1024;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v8 = new C2();
FuzzerInjectionPoint(7);
try { v8.valueOf(); } catch (e) {}