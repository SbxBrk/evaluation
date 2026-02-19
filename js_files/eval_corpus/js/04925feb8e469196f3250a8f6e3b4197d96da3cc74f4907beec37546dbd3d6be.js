
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        let v6 = Map.constructor;

        class C7 {

            constructor(a9, a10, a11, a12) {

                ({"h":v6,"length":a9,} = f0);

                super.e;

                try {

                    super.p();

                } catch(e15) {

                }

            }

        }

        new C7();

        new C7();

    }

    return a3;

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();