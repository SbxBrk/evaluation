
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static toString(a2, a3) {
FuzzerInjectionPoint(3);
        return [a3,a3];
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
const v5 = new C0();
FuzzerInjectionPoint(7);
const v6 = v5.constructor;
FuzzerInjectionPoint(8);
const t6 = this.Intl.NumberFormat;
FuzzerInjectionPoint(9);
const v10 = t6();
FuzzerInjectionPoint(10);
try { v10.format(v6); } catch (e) {}