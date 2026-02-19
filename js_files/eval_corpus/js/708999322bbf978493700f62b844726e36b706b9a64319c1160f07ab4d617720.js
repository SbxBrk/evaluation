
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends WeakMap {

    static m(a3, a4, a5) {
FuzzerInjectionPoint(3);
        for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
            [...v6];
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
            } catch(e8) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
try { C1.m(C1, C1, C1, WeakMap); } catch (e) {}