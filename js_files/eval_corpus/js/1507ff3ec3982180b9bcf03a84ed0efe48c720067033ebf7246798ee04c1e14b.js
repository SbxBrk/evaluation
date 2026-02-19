
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        this.a = this;
FuzzerInjectionPoint(4);
        function f3(a4, a5) {
FuzzerInjectionPoint(5);
            return C0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v8 = ["function",this];
FuzzerInjectionPoint(8);
        Worker(f3, { arguments: v8, type: "function" });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
const v11 = new C0();
FuzzerInjectionPoint(12);
try { v11.m(); } catch (e) {}