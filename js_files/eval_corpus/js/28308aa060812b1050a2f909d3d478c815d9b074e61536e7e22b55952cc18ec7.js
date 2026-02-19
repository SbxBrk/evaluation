
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    valueOf(a3) {
FuzzerInjectionPoint(3);
        (1000.0).random(this, C1);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C1();
FuzzerInjectionPoint(7);
const v7 = new Date();
FuzzerInjectionPoint(8);
try { v7.setUTCHours(v5); } catch (e) {}