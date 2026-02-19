
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {

    function f5() {

    }

    f5();

    typeof f5 === "object";

    let v10 = 4096;

    v10-- ^ -1.0;

}

new Worker(f1, { type: "function" });