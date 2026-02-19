
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    try {
FuzzerInjectionPoint(3);
        f0();
FuzzerInjectionPoint(4);
    } catch(e5) {
FuzzerInjectionPoint(5);
        const v6 = [];
FuzzerInjectionPoint(6);
        class C7 {

            c = v6;

            a = v6;

        }
FuzzerInjectionPoint(10);
        const v8 = new C7();
FuzzerInjectionPoint(11);
        const v12 = JSON.stringify(v8, 16, 16)[36];
FuzzerInjectionPoint(12);
        try { JSON.parse(v12); } catch (e) {}
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return a3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();