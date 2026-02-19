
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        const v6 = JSON.stringify(JSON);

        JSON[1] = v6;

        JSON.parse(v6);

    }

    return a3;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage();