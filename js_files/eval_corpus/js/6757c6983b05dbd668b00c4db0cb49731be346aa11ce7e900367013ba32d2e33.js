
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v9 = {

            toString(a6, a7) {

                return /a\qa{1,2}?/sgiy;

            },

        };

        return a2;

    }

    ("p").search(f4);

    const v14 = typeof a2 === "symbol";

    for (let v15 = 0; v15 < 25; v15++) {

    }

    return v14;

}

const v19 = new Worker(f0, { type: "function" });

v19.getMessage(v19, Worker, v19, v19, "function");