
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    static n(a2) {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v3 = new C0();
FuzzerInjectionPoint(6);
new C0();
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    const v9 = a7 ?? a7;
FuzzerInjectionPoint(9);
    v9 ?? v9;
FuzzerInjectionPoint(10);
    return {};
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f5(f5, f5, f5);
FuzzerInjectionPoint(13);
try { v3.valueOf(); } catch (e) {}
FuzzerInjectionPoint(14);
new C0();
FuzzerInjectionPoint(15);
class C15 {

    static {
FuzzerInjectionPoint(17);
        gc();
FuzzerInjectionPoint(18);
    }

    get g() {
FuzzerInjectionPoint(20);
        try {
FuzzerInjectionPoint(21);
        } catch(e20) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }

    static [C0];

}
FuzzerInjectionPoint(26);
class C22 extends Set {

}