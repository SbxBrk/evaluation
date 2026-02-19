
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [11460,127,127,-3,1889827013,-8,11];

function f1() {

    return v0;

}

function f2(a3, a4, a5) {

    function f6() {

        f1(v0);

        Uint8ClampedArray(a3, a5);

        for (const v11 in "2") {

            function f12(a13) {

                function F14(a16, a17, a18) {

                    if (!new.target) { throw 'must be called with new'; }

                }

                +F14;

                return Array().concat();

            }

            f12(f12);

            f12();

            try {

            } catch(e25) {

                function f26() {

                    try {

                    const t0 = "function";

                    t0();

                    } catch (e) {}

                    const v32 = Math.tan(1.2010262472965243e+308 - 1.2010262472965243e+308);

                    v32 + v32;

                    return v0;

                }

                f26();

                gc({});

                const v39 = Set();

                v39.delete();

                let [v41] = v39;

                const v49 = {

                    get a() {

                        return this;

                    },

                    p(a44, a45) {

                        const v46 = a45 ?? a45;

                        v46 ?? v46;

                        let v48 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

                        return v48;

                    },

                };

            } finally {

            }

        }

        return a5;

    }

    ("p").search(f6);

    return a4;

}

const v55 = new Worker(f2, { type: "function" });

v55.getMessage();