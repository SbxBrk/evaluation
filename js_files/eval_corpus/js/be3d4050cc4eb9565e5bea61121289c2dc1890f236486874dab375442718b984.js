
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
C3 &= C3;
FuzzerInjectionPoint(4);
class C11 {

    m(a13) {
FuzzerInjectionPoint(6);
        function f14(a15, a16) {
FuzzerInjectionPoint(7);
            [] = a15;
FuzzerInjectionPoint(8);
            return f14;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Worker(f14, { type: C3 });
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
const v26 = new C11();
FuzzerInjectionPoint(14);
try { v26.m(-2); } catch (e) {}