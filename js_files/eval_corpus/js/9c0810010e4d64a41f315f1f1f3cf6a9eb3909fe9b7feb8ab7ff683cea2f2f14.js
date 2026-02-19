
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v6 = new Int16Array(58);

    async function f7(a8, a9) {

        for (const v10 of v6) {

        }

        await using v11 = a9;

        return f0;

    }

    f7();

    return a2;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();