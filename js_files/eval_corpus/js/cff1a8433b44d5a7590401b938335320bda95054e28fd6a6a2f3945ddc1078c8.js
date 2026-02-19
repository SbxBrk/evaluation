
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    async function f4(a5, a6) {

        await using v7 = a6;

        return a5;

    }

    return f4(f0, a1);

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage();