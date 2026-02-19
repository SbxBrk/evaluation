
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = `

            try {

                function f6(a7, a8) {

                    function f9() {

                    }

                    const v10 = /h(?:a*)*/udsiy;

                    class C11 {

                        p(a13, a14) {

                        }

                    }

                    let v15 = 10;

                    for (;

                        (() => {

                            const v16 = v15--;

                            v16 * v16;

                            return v16;

                        })();

                        ) {

                        const v20 = {

                            n() {

                                super.b;

                            },

                        };

                        ("255").search(v10);

                    }

                    function f23() {

                        const v28 = {

                            p(a25, a26) {

                                C11.p();

                            },

                        };

                        v28.p();

                    }

                    f23();

                }

                f6();

            } catch(e32) {

            }

        `;

        eval(v5);

    }

}

const v38 = new Worker(f0, { type: "function" });

v38.getMessage();