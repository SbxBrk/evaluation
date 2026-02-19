
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        for (let v6 = 0; v6 < 5; v6++) {

            let v7 = 9;

            v7 <<= 1820;

        }

    }

    return a3;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();