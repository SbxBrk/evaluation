
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

}
FuzzerInjectionPoint(3);
function f7(a8, a9) {
FuzzerInjectionPoint(4);
    const v15 = {

        [C5]: a9,

        __proto__: C5,

        p(a11, a12, a13) {
FuzzerInjectionPoint(8);
            return -268435456;
FuzzerInjectionPoint(9);
        },

        get b() {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v15;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f7(Date, Date);
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
class C24 {

    #p(a26) {
FuzzerInjectionPoint(20);
        for (const v27 of a26) {
FuzzerInjectionPoint(21);
            const v32 = {

                set d(a31) {
FuzzerInjectionPoint(23);
                },

            };
FuzzerInjectionPoint(25);
            class C41 {

                static [65535] = 16;

                128;

                [257];

            }
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }

}