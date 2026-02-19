
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /t+/mudsgi;
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        f1();
FuzzerInjectionPoint(5);
    } catch(e6) {
FuzzerInjectionPoint(6);
        const v7 = [];
FuzzerInjectionPoint(7);
        class C8 {

            c = v7;

            a = v0;

        }
FuzzerInjectionPoint(11);
        const v9 = new C8();
FuzzerInjectionPoint(12);
        const v13 = JSON.stringify(v9, 16, 16)[36];
FuzzerInjectionPoint(13);
        try { JSON.parse(v13); } catch (e) {}
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1(v0, v0, v0);