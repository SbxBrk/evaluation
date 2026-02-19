
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[^D\P{scx=Greek}]/mdvgy;
FuzzerInjectionPoint(2);
class C1 {

    constructor(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
        function f8(a9, a10) {
FuzzerInjectionPoint(5);
            return a4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        Date.toString = f8;
FuzzerInjectionPoint(8);
        const v13 = ([-1.5617267523669865e+308,-1.5617267523669865e+308,-1.5617267523669865e+308,-1.5617267523669865e+308,Date]).toLocaleString();
FuzzerInjectionPoint(9);
        try {
FuzzerInjectionPoint(10);
            eval(v13);
FuzzerInjectionPoint(11);
        } catch(e16) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
new C1(C1, v0);