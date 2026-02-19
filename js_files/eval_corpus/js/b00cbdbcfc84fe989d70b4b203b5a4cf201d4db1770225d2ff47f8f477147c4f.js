
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6) {

            return a2;

        }

        const v7 = [f5];

        v7.valueOf = f5;

        for (const v8 in v7) {

        }

    }

    return a3;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();