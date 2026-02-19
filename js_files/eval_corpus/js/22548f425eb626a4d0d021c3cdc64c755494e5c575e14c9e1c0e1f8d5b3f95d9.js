
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            function f9() {

                return f9;

            }

            class C10 extends f9 {

                constructor(a12) {

                    /wP\u{12345}\u{23456}/vsgi;

                    function F14(a16, a17) {

                        if (!new.target) { throw 'must be called with new'; }

                    }

                    typeof 4294967296 === "WS";

                }

            }

            new C10(f5);

            return v4;

        }

        f5(f5, f0);

    `;

    eval(v4);

    return a3;

}

const v28 = new Worker(f0, { type: "function" });

v28.getMessage(f0, f0, v28, Worker);