
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {
FuzzerInjectionPoint(3);
        class C8 {

            o(a10) {
FuzzerInjectionPoint(5);
                const t4 = "name";
FuzzerInjectionPoint(6);
                t4[this] **= a10;
FuzzerInjectionPoint(7);
            }

        }
FuzzerInjectionPoint(9);
        const v11 = new C8();
FuzzerInjectionPoint(10);
        try { v11.o(a5, a6, 1073741824); } catch (e) {}
FuzzerInjectionPoint(11);
    }

    m(a14, a15) {
FuzzerInjectionPoint(13);
        let {"g":v16,} = this;
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
const v17 = new C3(1073741824, "mZzXi");
FuzzerInjectionPoint(17);
new C3(-820951.1312244651, v17);