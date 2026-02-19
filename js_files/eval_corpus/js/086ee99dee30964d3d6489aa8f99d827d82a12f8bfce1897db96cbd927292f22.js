
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v0 = 0; v0 < 100; v0++) {
FuzzerInjectionPoint(2);
    const v11 = {

        valueOf() {
FuzzerInjectionPoint(4);
            let v2;
FuzzerInjectionPoint(5);
            try { v2 = this(); } catch (e) {}
FuzzerInjectionPoint(6);
            function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
                `resizable${-0.0}p`;
FuzzerInjectionPoint(8);
                return f4;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            const t6 = f4(v2, v0, v0);
FuzzerInjectionPoint(11);
            t6();
FuzzerInjectionPoint(12);
            return v2;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v11.valueOf();
FuzzerInjectionPoint(16);
}