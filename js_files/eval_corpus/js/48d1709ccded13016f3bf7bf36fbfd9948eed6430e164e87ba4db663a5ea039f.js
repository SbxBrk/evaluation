
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v5 = [f0];

        const t2 = Map.constructor;

        t2();

        class C10 {

            h = 250;

            constructor(a12, a13, a14, a15) {

                a12--;

                a13 >> a13;

                a13 << a13;

                typeof this;

            }

            [v5];

        }

        new C10();

        new C10();

    }

    return a1;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage(v25, v25);