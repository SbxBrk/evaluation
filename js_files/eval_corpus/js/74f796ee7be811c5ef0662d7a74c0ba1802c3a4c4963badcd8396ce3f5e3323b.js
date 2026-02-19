
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
class C4 extends C1 {

}
FuzzerInjectionPoint(6);
new C4();
FuzzerInjectionPoint(7);
class C8 {

    o(a10) {
FuzzerInjectionPoint(9);
        try { this.o(); } catch (e) {}
FuzzerInjectionPoint(10);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(11);
            `p${"bigint"}bigint${1.5209124441668248e+308}-1112196790`;
FuzzerInjectionPoint(12);
        }

    }

}
FuzzerInjectionPoint(15);
const v14 = new C8();
FuzzerInjectionPoint(16);
v14.o();