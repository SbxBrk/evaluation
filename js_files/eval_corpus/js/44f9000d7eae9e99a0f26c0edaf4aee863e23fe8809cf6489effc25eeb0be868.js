
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    for (let v6 = 0; v6 < 5; v6++) {

        const v7 = `

            try {

                function f8(a9, a10) {

                    const v14 = new BigUint64Array(128);

                    "L" | v14.join(9);

                    const v19 = { [a3]: f8, [0.6124088627598887]: 4294967296 };

                    4294967296 instanceof a5;

                    for (let v21 = 0; v21 < 5; v21++) {

                        f8.e **= -163530867;

                        function F22(a24, a25, a26) {

                            if (!new.target) { throw 'must be called with new'; }

                        }

                    }

                    function f27() {

                        return "L";

                    }

                    class C28 extends f27 {

                        e = f8;

                        constructor(a30) {

                            class C31 {

                                constructor(a33, a34) {

                                }

                            }

                        }

                    }

                    return f2;

                }

                f8();

            } catch(e36) {

            }

        `;

        eval(v7);

    }

    return a5;

}

const v42 = new Worker(f2, { type: "function" });

v42.getMessage();