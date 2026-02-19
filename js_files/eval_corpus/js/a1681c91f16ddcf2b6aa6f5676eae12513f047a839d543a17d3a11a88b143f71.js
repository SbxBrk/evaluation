
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    toString(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
            return C0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Worker(f3, { type: "string" });
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v11 = new C0();
FuzzerInjectionPoint(10);
try { v11.toString(v11, C0); } catch (e) {}