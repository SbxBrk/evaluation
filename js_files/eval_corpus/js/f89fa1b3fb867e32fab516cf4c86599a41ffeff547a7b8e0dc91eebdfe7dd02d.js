
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3) {
FuzzerInjectionPoint(3);
        this.a = this;
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
            return a5;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        const v9 = ["function",this];
FuzzerInjectionPoint(8);
        Worker(f4, { arguments: v9, type: "function" });
FuzzerInjectionPoint(9);
    }

    536870888 = 2;

}
FuzzerInjectionPoint(12);
const v12 = new C1();
FuzzerInjectionPoint(13);
try { v12.m(); } catch (e) {}