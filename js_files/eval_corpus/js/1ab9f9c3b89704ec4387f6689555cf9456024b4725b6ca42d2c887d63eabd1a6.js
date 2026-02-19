
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v12 = {

        valueOf() {
FuzzerInjectionPoint(4);
            try { this(); } catch (e) {}
FuzzerInjectionPoint(5);
            const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(6);
            function f5(a6, a7, a8) {
FuzzerInjectionPoint(7);
                const t3 = a6.constructor;
FuzzerInjectionPoint(8);
                t3(v3);
FuzzerInjectionPoint(9);
                return a7;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            try { f5(1073741823n); } catch (e) {}
FuzzerInjectionPoint(12);
            return v0;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v12.valueOf();
FuzzerInjectionPoint(16);
}