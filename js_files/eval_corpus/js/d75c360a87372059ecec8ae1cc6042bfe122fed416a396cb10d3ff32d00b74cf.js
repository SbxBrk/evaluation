
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        const v6 = [1000000000.0,1000000000000.0,-1.6262575246699304e+308,-0.0,0.9853739248924984,-1000.0,1000000000000.0,-5927.62077511067,1.4423988569664292];
FuzzerInjectionPoint(4);
        function f7(a8) {
FuzzerInjectionPoint(5);
            return C0;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Object.defineProperty(v6, "iterator", { enumerable: true, get: a4, set: f7 });
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C0();