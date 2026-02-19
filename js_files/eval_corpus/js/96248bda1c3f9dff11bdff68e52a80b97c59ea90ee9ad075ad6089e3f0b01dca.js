
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = `

            try {

                function f6(a7, a8) {

                    for (let v11 = 0; v11 < 5; v11++) {

                        f6.e **= -163530867;

                        function F12(a14, a15, a16) {

                            if (!new.target) { throw 'must be called with new'; }

                        }

                    }

                    function f17() {

                    }

                    class C18 extends f17 {

                        e = f6;

                        constructor(a20) {

                            let v21 = 10;

                            for (; v21--;) {

                                typeof 4294967296 === "bigint";

                            }

                        }

                    }

                    new C18();

                    return a8;

                }

                f6();

            } catch(e28) {

            }

        `;

        eval(v5);

    }

}

const v34 = new Worker(f0, { type: "function" });

v34.getMessage();