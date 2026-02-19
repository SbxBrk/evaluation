
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = `

        function f3(a4, a5, a6) {

            ("xdY").e(v1);

            class C9 extends Array {

            }

            class C10 extends C9 {

                #n(a12, a13) {

                    let v14 = -0.0;

                    v14--;

                }

                #n(a17, a18) {

                }

            }

            return f3;

        }

    `;

    eval(v1);

    return f0;

}

const v24 = new Worker(f0, { type: "function" });

v24.getMessage(v24, Worker);