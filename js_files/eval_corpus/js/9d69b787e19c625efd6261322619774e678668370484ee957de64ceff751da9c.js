
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            return C0;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Worker(f3, { arguments: this, type: "function" });
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v10 = new C0();
FuzzerInjectionPoint(10);
try { v10.m(C0, v10); } catch (e) {}