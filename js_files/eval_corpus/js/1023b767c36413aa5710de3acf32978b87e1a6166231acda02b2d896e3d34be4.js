
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    return a3;

}

const v7 = new Worker(f0, { type: "function" });

for (let v9 = 0; v9 < 5; v9++) {

    try {

        v7.postMessage(v9, -1.3679592405846351e+308);

    } catch(e11) {

    }

}