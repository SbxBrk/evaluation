
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5() {

        for (let v6 = 0; v6 < 5; v6++) {

            v6 * 2;

        }

        return 2;

    }

    f5();

    f5();

    return 2;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();