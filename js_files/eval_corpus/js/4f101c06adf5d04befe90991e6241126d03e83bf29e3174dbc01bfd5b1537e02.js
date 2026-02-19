
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = [-1e-15];

    function f5() {

        return a1;

    }

    Object.defineProperty(v4, "valueOf", { writable: true, enumerable: true, value: f5 });

    const v6 = {};

    for (let v7 = 0; v7 < 88; v7++) {

        const v8 = %WasmArray();

    }

    const v9 = {};

    const v10 = {};

    const v11 = {};

    const v12 = {};

}

const v15 = { type: "function" };

const v16 = new Worker(f0, v15);

v16.getMessage(f0, v16, f0, "function", v15);