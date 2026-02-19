
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6, a7) {

            function f9(a10) {

            }

            this.onmessage = f9;

        }

        new Worker(f5, { type: "function" });

    }

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage();