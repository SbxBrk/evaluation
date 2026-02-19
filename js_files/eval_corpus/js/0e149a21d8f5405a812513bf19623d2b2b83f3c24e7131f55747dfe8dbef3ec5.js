
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
~-1000000000000.0;
FuzzerInjectionPoint(2);
class C12 extends Uint32Array {

    static valueOf(a14, a15, a16, a17) {
FuzzerInjectionPoint(4);
        super.length = 4.0;
FuzzerInjectionPoint(5);
    }

    o(a19, a20) {
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
try { C12.valueOf(); } catch (e) {}
FuzzerInjectionPoint(10);
const v22 = new C12();
FuzzerInjectionPoint(11);
v22.includes(v22);