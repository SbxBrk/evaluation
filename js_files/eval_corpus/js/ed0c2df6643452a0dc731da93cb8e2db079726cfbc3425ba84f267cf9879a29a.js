
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3, a4, a5) {
FuzzerInjectionPoint(3);
        class C6 {

        }
FuzzerInjectionPoint(5);
        const v7 = new C6();
FuzzerInjectionPoint(6);
        function F8() {
FuzzerInjectionPoint(7);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        class C10 extends F8 {

            [C6] = v7;

        }
FuzzerInjectionPoint(12);
        const v11 = new C10();
FuzzerInjectionPoint(13);
        JSON.toJSON = v11;
FuzzerInjectionPoint(14);
        JSON.parse(JSON.stringify(JSON));
FuzzerInjectionPoint(15);
    }

}
FuzzerInjectionPoint(17);
const v15 = new C0();
FuzzerInjectionPoint(18);
new C0(v15, C0, C0, v15);