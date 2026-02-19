
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    typeof "NT5s5" === "object";

    for (let v8 = 0; v8 < 25; v8++) {

    }

    return f0;

}

const v12 = new Worker(f0, { type: "function" });

v12.getMessage(v12, Worker, "function");