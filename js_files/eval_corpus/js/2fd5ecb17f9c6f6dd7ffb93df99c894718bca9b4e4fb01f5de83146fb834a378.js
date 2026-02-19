
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7, a8) {

            try {

                return -4294967295;

            } catch(e10) {

            } finally {

            }

            return a3;

        }

        f5();

        f5();

    }

    return f0;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage(Worker, v16, v16, v16);