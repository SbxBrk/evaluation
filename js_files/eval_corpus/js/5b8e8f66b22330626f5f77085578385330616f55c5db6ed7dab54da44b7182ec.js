
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7) {

            const v8 = a7?.forEach;

            return v8 ?? v8;

        }

        const v10 = a3 ? f5 : a3;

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

            for (let [i37, i38] = (() => {

                    function f21() {

                        for (let [i25, i26] = (() => {

                                let v23 = 10;

                                v23--;

                                return [0, v23];

                            })();

                            (() => {

                                const t0 = "1073741823";

                                const v28 = delete t0.length;

                                function f29() {

                                    function f30() {

                                        Uint8ClampedArray(10, -12, v10);

                                        return v28;

                                    }

                                }

                                return i25;

                            })();

                            ) {

                        }

                    }

                    return [-12, 10];

                })();

                i38;

                ) {

            }

            function f43() {

                const v50 = {

                    p(a45, a46) {

                        function f47(a48, a49) {

                            return a49;

                        }

                    },

                };

            }

            function f51(a52, a53) {

            }

        }

        return v16;

    }

    for (let v54 = 0; v54 < 5; v54++) {

        new SharedArrayBuffer(4008);

        const v63 = {

            get f() {

                return this;

            },

            p(a61, a62) {

                return this;

            },

        };

        ("p").search(f4);

    }

}

const v68 = new Worker(f0, { type: "function" });

v68.getMessage();