
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        const v8 = {

            __proto__: null,

            valueOf() {
FuzzerInjectionPoint(6);
                return super[this];
FuzzerInjectionPoint(7);
            },

        };
FuzzerInjectionPoint(9);
        const v16 = {

            n(a10, a11, a12) {
FuzzerInjectionPoint(11);
                Reflect.apply(v8.valueOf, 9, v8);
FuzzerInjectionPoint(12);
                return a12;
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        try { v16.n(); } catch (e) {}
FuzzerInjectionPoint(16);
    }

}
FuzzerInjectionPoint(18);
new C1();