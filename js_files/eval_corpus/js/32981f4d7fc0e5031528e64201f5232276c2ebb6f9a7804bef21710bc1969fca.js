
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = {};

    for (let v5 = 0; v5 < 5; v5++) {

        Object.defineProperty(v4.__proto__, 0, { enumerable: true, value: v5 });

    }

    return f0;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage(f0, f0, v10);