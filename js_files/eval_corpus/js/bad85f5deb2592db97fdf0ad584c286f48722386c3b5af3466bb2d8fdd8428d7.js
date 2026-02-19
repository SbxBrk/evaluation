
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        for (let v5 = 0; v5 < 5; v5++) {

            const v8 = Math.ceil(!v5);

            v8 & v8;

        }

        return f0;

    }

    const v10 = f4();

    f4();

    return v10;

}

const v15 = new Worker(f0, { type: "function" });

v15.getMessage();