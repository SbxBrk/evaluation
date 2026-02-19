
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v7 = {

        [-4294967295](a6) {

        },

    };

    ("p").localeCompare(4294967295);

    const v13 = Array(43280);

    const v14 = { __proto__: v13 };

    for (const v16 of "execution") {

        gc("async");

    }

    return v7;

}

const v23 = new Worker(f0, { type: "function" });

v23.getMessage();