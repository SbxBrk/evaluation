
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    m(a2) {
FuzzerInjectionPoint(3);
        function f3(a4, a5) {
FuzzerInjectionPoint(4);
            return a2;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        const v6 = f3.bind(f3, a2, C0);
FuzzerInjectionPoint(7);
        v6.name = v6;
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v7 = new C0();
FuzzerInjectionPoint(11);
try { v7.m(C0, v7); } catch (e) {}