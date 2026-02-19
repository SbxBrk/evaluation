
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a1;

}

function f4(a5, a6, a7) {

    for (let v8 = 0; v8 < 5; v8++) {

        try { f0(v8, v8, v8, v8, ...a7); } catch (e) {}

    }

    for (let v10 = 0; v10 < 5; v10++) {

        for (let v11 = 0; v11 < 5; v11++) {

        }

    }

    return a5;

}

const v15 = new Worker(f4, { type: "function" });

v15.getMessage(Worker);