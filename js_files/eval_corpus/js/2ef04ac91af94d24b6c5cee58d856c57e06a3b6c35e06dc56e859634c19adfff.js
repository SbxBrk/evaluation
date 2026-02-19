
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    async function f1(a2, a3, a4, a5) {

        return f1;

    }

    const v6 = f1();

    function f7() {

        return v6;

    }

    function f8(a9) {

        return a9;

    }

    Object.defineProperty(v6, "constructor", { enumerable: true, get: f7, set: f8 });

    return f7;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage(Worker);