
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};

const v1 = {};

function f3(a4, a5, a6) {

    let v7;

    try { v7 = a4(a4); } catch (e) {}

    for (let i10 = 0, i11 = 10;

        i11;

        (() => {

            function f14(a15, a16, a17) {

                const v32 = {

                    toString(a19, a20, a21, a22) {

                        function f23(a24, a25, a26, a27) {

                            ({ ...this }).testRunner.quit();

                            return f23;

                        }

                        f23(v7, a21, a20, a16);

                        return a6;

                    },

                };

                v32.toString(v32, v32, v32);

                return a16;

            }

            try { v1.hypot("23967842", v0, f14); } catch (e) {}

            f14(f14, f14, f14);

        })()) {

    }

    return f3;

}

f3(f3);