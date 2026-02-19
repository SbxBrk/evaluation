
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    o(a2) {
FuzzerInjectionPoint(3);
        let v3 = 0;
FuzzerInjectionPoint(4);
        while (v3 <= 30271) {
FuzzerInjectionPoint(5);
            v3++;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C0();
FuzzerInjectionPoint(10);
v7.o();