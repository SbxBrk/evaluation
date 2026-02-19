
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7) {

            const v8 = a7?.forEach;

            v8 ?? v8;

            return f5;

        }

        a3 ? f5 : a3;

        f5 ??= a3;

        const v16 = {

            p(a12) {

                return a12;

            },

            p(a14, a15) {

                return f5;

            },

        };

        for (const v17 in v16) {

        }

        function f18() {

            for (let [i31, i32] = (() => {

                    function f21() {

                        for (let [i25, i26] = (() => {

                                let v23 = 10;

                                v23--;

                                return [0, v23];

                            })();

                            i25;

                            ) {

                        }

                        return f5;

                    }

                    return [-12, 10];

                })();

                i32;

                ) {

            }

            return f4;

        }

    }

    for (let v37 = 0; v37 < 5; v37++) {

        new SharedArrayBuffer();

        const v42 = new SharedArrayBuffer(4008);

        new Uint8Array(v42);

        const v48 = {

            p(a46, a47) {

                return a3;

            },

        };

        ("p").search(f4);

    }

}

const v53 = new Worker(f0, { type: "function" });

v53.getMessage(v53, f0, v53, f0);