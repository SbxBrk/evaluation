
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let [i9, i10] = (() => {

            eval("");

            return [0, 10];

        })();

        i10;

        (() => {

            function f13(a14) {

                return f13;

            }

            a3++;

            i10--;

        })()) {

    }

    return f0;

}

const v21 = { type: "function" };

const v22 = new Worker(f0, v21);

v22.getMessage(v22, Worker, Worker, v21);