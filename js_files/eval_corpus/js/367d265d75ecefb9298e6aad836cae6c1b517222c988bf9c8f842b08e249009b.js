
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    o(a5) {
FuzzerInjectionPoint(3);
        this.toString = Symbol;
FuzzerInjectionPoint(4);
        const t3 = "name";
FuzzerInjectionPoint(5);
        t3[this] **= Float32Array;
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v6 = new C3();
FuzzerInjectionPoint(9);
try { v6.o("name", "name", v6, v6, Float32Array); } catch (e) {}