
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3) {
FuzzerInjectionPoint(3);
        try { this.o(); } catch (e) {}
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            `p${"bigint"}bigint${1.5209124441668248e+308}-1112196790`;
FuzzerInjectionPoint(6);
            function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
                return f7;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }

}
FuzzerInjectionPoint(12);
const v11 = new C1();
FuzzerInjectionPoint(13);
v11.o();