
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float64Array();

function f2(a3, a4, a5) {

    function f6(a7) {

    }

    for (let v8 = 0; v8 < 5; v8++) {

        const v11 = {};

        new Worker(f6, { type: "function" });

    }

    return f2;

}

const v16 = { type: "function" };

const v17 = new Worker(f2, v16);

v17.getMessage(v17, v16, v17, "function", Float64Array);