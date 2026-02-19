
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Array {

    static valueOf(a3, a4, a5) {
FuzzerInjectionPoint(3);
        delete a4[2];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v7 = new C1();
FuzzerInjectionPoint(7);
try { v7.slice(C1); } catch (e) {}