
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1.8233198838051766e+307,-1000.0,1.7976931348623157e+308,603.1716231832088,-5.298501812824913e+307,1e-15];
FuzzerInjectionPoint(2);
class C4 {

    constructor(a6, a7, a8) {
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            v1.length += a7;
FuzzerInjectionPoint(6);
        } catch(e9) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
const v10 = new C4(-1059, -1000000000.0);
FuzzerInjectionPoint(11);
new C4(-14, v10);