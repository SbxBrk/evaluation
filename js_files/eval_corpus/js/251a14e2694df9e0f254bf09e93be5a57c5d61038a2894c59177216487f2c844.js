
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3, a4, a5) {
FuzzerInjectionPoint(3);
        for (const v7 in [1.7976931348623157e+308,...a4]) {
FuzzerInjectionPoint(4);
        }
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v8 = new C1();
FuzzerInjectionPoint(8);
try { v8.o(v8, 1.7976931348623157e+308, C1); } catch (e) {}