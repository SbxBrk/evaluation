
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(8);
FuzzerInjectionPoint(2);
class C3 {

    static n(a5, a6) {
FuzzerInjectionPoint(4);
        this.apply(this, v2);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
try { C3.n(Int16Array, Int16Array, 8, Int16Array, 8); } catch (e) {}