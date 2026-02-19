
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 25; v4++) {

        function f5() {

            return v4;

        }

        f5.prototype;

    }

    return a2;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage();