
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3) {
FuzzerInjectionPoint(3);
        const t2 = "name";
FuzzerInjectionPoint(4);
        t2[this] **= a3;
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v4 = new C1();
FuzzerInjectionPoint(8);
try { v4.o(); } catch (e) {}