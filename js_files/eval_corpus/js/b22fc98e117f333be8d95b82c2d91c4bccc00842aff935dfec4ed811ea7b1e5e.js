
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function f5(a6, a7) {

            const v8 = a7?.forEach;

            return v8 ?? v8;

        }

        const v10 = a3 ? f5 : a3;

        f5 ??= a3;

        f4();

        const v17 = {

            p(a13) {

                return a3;

            },

            p(a15, a16) {

                return f0;

            },

        };

        for (const v18 in v17) {

        }

        return v10;

    }

    for (let v19 = 0; v19 < 5; v19++) {

        ("p").search(f4);

    }

    return f0;

}

const v25 = new Worker(f0, { type: "function" });

v25.getMessage();