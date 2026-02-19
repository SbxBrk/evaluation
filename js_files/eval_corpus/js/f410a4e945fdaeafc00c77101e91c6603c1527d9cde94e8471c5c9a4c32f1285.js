
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    m(a3) {
FuzzerInjectionPoint(3);
        function f4(a5, a6) {
FuzzerInjectionPoint(4);
            return a6;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        Worker(f4, -26101);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v9 = new C1();
FuzzerInjectionPoint(10);
try { v9.m(v9); } catch (e) {}