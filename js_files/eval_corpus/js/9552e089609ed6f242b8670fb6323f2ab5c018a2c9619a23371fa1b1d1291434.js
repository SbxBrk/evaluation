
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return 11n;

}

function f3(a4, a5) {

    for (const v6 of "-65536") {

        return f1;

    }

    return f1;

}

const v9 = { type: "function" };

v9.flushDenormals = 11n;

new Worker(f3, v9);