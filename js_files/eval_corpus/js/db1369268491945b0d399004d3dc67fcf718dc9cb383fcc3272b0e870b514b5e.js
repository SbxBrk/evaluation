
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -14;
FuzzerInjectionPoint(2);
class C1 {

    p(a3) {
FuzzerInjectionPoint(4);
        let v2 = this;
FuzzerInjectionPoint(5);
        ({"a":v2,"c":v0,...a3} = a3);
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
const v4 = new C1();
FuzzerInjectionPoint(9);
try { v4.p(); } catch (e) {}