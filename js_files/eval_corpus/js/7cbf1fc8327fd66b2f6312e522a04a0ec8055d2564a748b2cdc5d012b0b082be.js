
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4) {
FuzzerInjectionPoint(3);
        try {
FuzzerInjectionPoint(4);
            const v6 = [-1000000.0,1.0,-683984.3733051163,-1000000000000.0,-4.0,-1000000000000.0];
FuzzerInjectionPoint(5);
            function f7() {
FuzzerInjectionPoint(6);
                return C0;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            function f8(a9) {
FuzzerInjectionPoint(9);
                return a9;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            Object.defineProperty(v6, 1455971202, { enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(12);
            v6.length >>>= 102;
FuzzerInjectionPoint(13);
        } catch(e10) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C0(C0, C0, C0);