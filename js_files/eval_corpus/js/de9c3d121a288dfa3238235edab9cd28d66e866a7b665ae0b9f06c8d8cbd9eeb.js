
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f16(a17, a18, a19, a20) {
FuzzerInjectionPoint(2);
    function f26() {
FuzzerInjectionPoint(3);
        const v30 = {

            valueOf() {
FuzzerInjectionPoint(5);
                try { this(); } catch (e) {}

                return 9;

            },

        };
FuzzerInjectionPoint(9);
        v30.valueOf(v30, 12642);

        return a19;
FuzzerInjectionPoint(11);
    }

    for (let v32 = 0; v32 < 100; v32++) {
FuzzerInjectionPoint(13);
        f26();
FuzzerInjectionPoint(14);
    }

}
FuzzerInjectionPoint(16);
f16(9, 12642, f16(), 12642);