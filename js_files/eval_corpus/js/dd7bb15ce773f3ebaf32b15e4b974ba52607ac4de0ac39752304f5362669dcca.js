
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            async function f9(a10, a11, a12) {

                const v15 = ("1184822411")[-9223372036854775807n];

                function f16(a17) {

                    return f9;

                }

                class C18 extends f16 {

                    static [v15];

                }

                try {

                const t0 = 151856190n;

                t0(a2, v4);

                } catch (e) {}

                try {

                const t0 = 151856190n;

                t0(f0, v15, a11);

                } catch (e) {}

                function f23(a24, a25, a26) {

                    return a24;

                }

                f23.caller = f23;

                const t23 = 12n;

                t23.a = 12n;

                const v27 = {};

                function f28() {

                    return f28;

                }

                f28();

                return "1184822411";

            }

            f9(v4, a6, f5);

            return a2;

        }

        f5();

        f5(a2, f0, f0);

    }

    return a1;

}

const v35 = { type: "function" };

const v36 = new Worker(f0, v35);

v36.getMessage(v35, "function", "function");