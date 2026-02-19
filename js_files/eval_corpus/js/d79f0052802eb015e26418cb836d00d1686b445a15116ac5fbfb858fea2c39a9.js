
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = async (a5, a6, a7) => {

        return Symbol;

        await Proxy;

        return f0;

    };

    for (let v11 = 0; v11 < 25; v11++) {

        v4(v4, f0, v11);

    }

    return f0;

}

const v16 = new Worker(f0, { type: "function" });

v16.getMessage();