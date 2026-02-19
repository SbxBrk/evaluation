
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    o(a3) {
FuzzerInjectionPoint(3);
        try { this.o(this, "bigint", "bigint", "bigint"); } catch (e) {}
FuzzerInjectionPoint(4);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
            `p${"bigint"}bigint${1.5209124441668248e+308}-1112196790`;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v7 = new C1();
FuzzerInjectionPoint(10);
v7.o(v7);