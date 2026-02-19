
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const v2 = `

        class C3 {

            static [5];

            n(a5, a6) {

                with (Date) {

                }

            }

        }

    `;

    eval(v2);

    return v2;

}

const v13 = new Worker(f1, { type: "function" });

v13.getMessage(5, f1, Worker, 5, 5);