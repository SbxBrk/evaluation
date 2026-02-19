
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            function f9() {

                return v4;

            }

            async function f10(a11, a12, a13) {

                const v14 = a13.constructor;

                class C17 {

                }

                try {

                const t0 = 151856190n;

                t0(v4, f0, a12, f10, a7);

                } catch (e) {}

                try {

                const t0 = 151856190n;

                t0();

                } catch (e) {}

                function f20(a21, a22, a23) {

                }

                f20.caller = f20;

                const t21 = 12n;

                t21.a = 12n;

                function f24() {

                    return f24;

                }

                const v25 = {};

                v14();

                return a6;

            }

            f10(f9, f9, f10);

            return f10;

        }

        f5(f5, v4, f5);

        f5();

    }

    return a3;

}

const v33 = new Worker(f0, { type: "function" });

v33.getMessage();