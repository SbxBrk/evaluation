
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            return C0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        function f8(a9) {
FuzzerInjectionPoint(8);
            return f8;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        Object.defineProperty(v6, "toString", { enumerable: true, get: f7, set: f8 });
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
new C0();
FuzzerInjectionPoint(14);
const v11 = new C0();
FuzzerInjectionPoint(15);
const t14 = v11.constructor;
FuzzerInjectionPoint(16);
new t14();