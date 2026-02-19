
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[^D\P{scx=Greek}]/mdvgy;
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        a4.compile();
FuzzerInjectionPoint(5);
        function f9(a10, a11) {
FuzzerInjectionPoint(6);
            return a4;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        Date.toString = f9;
FuzzerInjectionPoint(9);
        const v13 = [-1.5617267523669865e+308,-1.5617267523669865e+308,-1.5617267523669865e+308,-1.5617267523669865e+308,Date];
FuzzerInjectionPoint(10);
        const v14 = v13.toLocaleString(C1, v13);
FuzzerInjectionPoint(11);
        try {
FuzzerInjectionPoint(12);
            eval(v14);
FuzzerInjectionPoint(13);
        } catch(e17) {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
new C1(C1, v0);