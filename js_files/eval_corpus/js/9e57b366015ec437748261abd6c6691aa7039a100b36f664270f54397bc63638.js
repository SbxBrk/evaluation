
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

function f1(a2, a3, a4) {

    function f5() {

        f0();

        const v8 = Uint8ClampedArray(a4, a3);

        function F9(a11, a12, a13, a14) {

            if (!new.target) { throw 'must be called with new'; }

        }

        for (const v16 in "2") {

            try {

                let v19;

                try { v19 = FinalizationRegistry(); } catch (e) {}

                SharedArrayBuffer(v8, "MIN_VALUE");

                /\u{12345}\u{23456}/dvi;

                class C25 {

                    static {

                        ("undefined").split(this);

                        /(?:ab)+/msgi;

                    }

                }

                eval("");

                Uint8Array(v19);

                Int32Array("MIN_VALUE");

            } catch(e35) {

            } finally {

                try {

                const t0 = "MIN_VALUE";

                t0();

                } catch (e) {}

            }

            function f37(a38, a39, a40) {

                const v45 = {

                    set a(a42) {

                        eval(a40);

                    },

                };

                const v48 = Int8Array(255);

                constructor(constructor);

                return v48;

            }

            constructor();

            ([])?.map;

        }

        return F9;

    }

    ("p").search(f5);

    return a4;

}

const v60 = new Worker(f1, { type: "function" });

v60.getMessage();