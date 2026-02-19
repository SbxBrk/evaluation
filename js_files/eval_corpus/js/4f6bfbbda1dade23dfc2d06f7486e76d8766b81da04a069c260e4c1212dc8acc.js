
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 25; v4++) {

        function f5(a6) {

            function* f8(a9, a10, a11, a12) {

                yield* Int8Array;

                return a12;

            }

            const v13 = f8(Int8Array, a3, f5, v4);

            try { v13.drop(); } catch (e) {}

            return a3;

        }

        f5();

        f5(v4);

    }

    return a3;

}

const v19 = { type: "function" };

const v20 = new Worker(f0, v19);

v20.getMessage(v20, v20, v19, v20);