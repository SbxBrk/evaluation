
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    class C0 {

    }
FuzzerInjectionPoint(4);
    class C1 {

    }
FuzzerInjectionPoint(6);
    class C2 {

        o(a4, a5) {
FuzzerInjectionPoint(8);
            for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(9);
                const v7 = C0 + v6;
FuzzerInjectionPoint(10);
                v7.codePointAt(C2, C2, v7, this);
FuzzerInjectionPoint(11);
                Object.defineProperty(a5, "c", { value: v7 });
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
        }

    }
FuzzerInjectionPoint(15);
    const v10 = new C2();
FuzzerInjectionPoint(16);
    try { v10.o(Math, C1); } catch (e) {}
FuzzerInjectionPoint(17);
}