
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v4 = /U(?=)(ab|cde)^a[^123]?/mug;

    function f5(a6, a7) {

        return f0;

    }

    v4.constructor = f5;

    ("58543").split(v4);

    return a1;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();