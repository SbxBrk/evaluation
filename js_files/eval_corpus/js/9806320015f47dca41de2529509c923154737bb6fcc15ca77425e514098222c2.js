
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        function f5(a6) {

            return f5;

        }

        const v7 = /\11/msgiy;

        with (v7) {

            try { source(f5, a1, v7, f0, v4); } catch (e) {}

        }

    }

    return a3;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();