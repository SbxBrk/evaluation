
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    typeof "NT5s5" === "function";

    for (let v8 = 0; v8 < 25; v8++) {

    }

    return f0;

}

const v11 = { type: "function" };

const v12 = new Worker(f0, v11);

v12.getMessage(v11, "function", f0, v12, v12);