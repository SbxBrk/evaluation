
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [129n];
FuzzerInjectionPoint(2);
class C2 {

    m(a4) {
FuzzerInjectionPoint(4);
        function f5(a6, a7) {
FuzzerInjectionPoint(5);
            return 129n;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Worker(f5, { arguments: v1, type: "function" });
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v12 = new C2();
FuzzerInjectionPoint(11);
try { v12.m(); } catch (e) {}