
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = `

        function f5(a6, a7) {

            let v8 = 10;

            for (;

                v8--;

                (() => {

                    for (let v10 = 0; v10 < 5; v10++) {

                    }

                })()) {

            }

            function f11() {

                return a3;

            }

            return f5;

        }

        f5();

    `;

    eval(v4);

    return a2;

}

const v17 = { type: "function" };

const v18 = new Worker(f0, v17);

v18.getMessage(v17, v17, v18, v18, Worker);