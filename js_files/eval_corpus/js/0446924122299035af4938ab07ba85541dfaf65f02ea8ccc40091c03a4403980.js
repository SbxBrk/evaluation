
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 100; v2++) {
FuzzerInjectionPoint(2);
    const v16 = {

        valueOf() {
FuzzerInjectionPoint(4);
            let v5;
FuzzerInjectionPoint(5);
            try { v5 = this(this, this); } catch (e) {}
FuzzerInjectionPoint(6);
            const v6 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(7);
            function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
                const t4 = a9.constructor;
FuzzerInjectionPoint(9);
                t4(v6);
FuzzerInjectionPoint(10);
                return v5;
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            try { f8(1073741823n); } catch (e) {}
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v16.valueOf(-268435456);
FuzzerInjectionPoint(16);
}