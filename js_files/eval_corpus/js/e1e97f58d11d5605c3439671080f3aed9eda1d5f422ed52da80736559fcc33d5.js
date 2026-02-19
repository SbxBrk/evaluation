
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 25; v4++) {

        gc({});

        const v9 = new Int32Array();

        function f10(a11, a12) {

            const v13 = { ...v9 };

        }

    }

    return ArrayBuffer;

}

const v18 = new Worker(f0, { type: "function" });

v18.getMessage(f0, 5);