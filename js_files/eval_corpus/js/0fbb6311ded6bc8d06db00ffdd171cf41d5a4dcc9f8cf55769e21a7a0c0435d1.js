
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        const v10 = new Date();
FuzzerInjectionPoint(4);
        try {
FuzzerInjectionPoint(5);
            v10["setYear"](a8);
FuzzerInjectionPoint(6);
        } catch(e13) {
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }

}
FuzzerInjectionPoint(10);
new C3(129n, 58575n, 129n, -1520728455n);