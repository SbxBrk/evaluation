
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 5; v0++) {
FuzzerInjectionPoint(2);
    const v12 = {

        valueOf() {
FuzzerInjectionPoint(4);
            const v2 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(5);
            function f3(a4, a5, a6) {
FuzzerInjectionPoint(6);
                a4(v2);
FuzzerInjectionPoint(7);
                return v2;
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            do {
FuzzerInjectionPoint(10);
                v0++;
FuzzerInjectionPoint(11);
            } while ((() => {
FuzzerInjectionPoint(12);
                    const v10 = v0 < 23683;
FuzzerInjectionPoint(13);
                    !v10;
FuzzerInjectionPoint(14);
                    return v10;
FuzzerInjectionPoint(15);
                })())
FuzzerInjectionPoint(16);
            return v0;
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v12.valueOf();
FuzzerInjectionPoint(20);
}