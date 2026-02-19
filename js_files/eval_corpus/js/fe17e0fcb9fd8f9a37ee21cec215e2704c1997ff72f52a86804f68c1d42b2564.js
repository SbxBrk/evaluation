
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v6 = 0; v6 < 5; v6++) {

        function f7(a8, a9, a10) {

            return v6;

        }

        if (null === Date) {

            let v12 = undefined;

            let v13 = 4294967295;

            [v12,v13] = v13;

        }

    }

    return a2;

}

const v17 = new Worker(f0, { type: "function" });

v17.getMessage();