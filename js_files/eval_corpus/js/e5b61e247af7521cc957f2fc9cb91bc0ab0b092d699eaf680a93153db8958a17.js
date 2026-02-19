
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        for (let v6 = 0; v6 < 5; v6++) {

            class C7 {

            }

        }

        try {

            744 in a1;

        } catch(e9) {

        }

    }

    return f0;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();