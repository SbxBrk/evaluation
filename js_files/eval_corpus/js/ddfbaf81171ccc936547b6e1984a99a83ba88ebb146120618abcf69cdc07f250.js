
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 {

    o(a7) {
FuzzerInjectionPoint(6);
        const t5 = "name";
FuzzerInjectionPoint(7);
        t5[this] **= a7;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v8 = new C5();
FuzzerInjectionPoint(11);
v8.toString = f0;
FuzzerInjectionPoint(12);
try { v8.o(f0); } catch (e) {}