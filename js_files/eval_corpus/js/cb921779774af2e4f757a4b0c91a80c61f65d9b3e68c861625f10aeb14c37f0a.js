
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    for (let v4 = 0; v4 < 10; v4++) {

        function f5() {

        }

    }

    let v6 = -1781179458;

    v6 >>>= 12;

}

let v10 = 10;

v10--;

new Worker(f0, { type: "function" });