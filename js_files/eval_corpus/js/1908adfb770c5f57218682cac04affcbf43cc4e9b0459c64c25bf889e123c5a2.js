
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            const v11 = !(!{});

            v11 && v11;

            return a7;

        }

        const v13 = f5();

        f5(v13, v13, v13);

        undefined === true;

    }

    return f0;

}

const v21 = new Worker(f0, { type: "function" });

v21.getMessage();