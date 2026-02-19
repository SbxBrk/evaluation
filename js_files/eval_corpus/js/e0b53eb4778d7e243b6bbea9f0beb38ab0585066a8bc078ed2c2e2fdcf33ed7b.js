
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 5; v4++) {

        ("58543").split(/U(?=)(ab|cde)^a[^123]?/uds);

    }

    return f0;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage(v11, v11, v11, v11);