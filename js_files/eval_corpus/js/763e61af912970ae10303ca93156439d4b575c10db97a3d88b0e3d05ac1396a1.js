
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function f2() {

}

function f5(a6, a7, a8) {

    function f10(a11) {

    }

    this.onmessage = f10;

    typeof F0 === "string";

}

new Worker(f5, { type: "function" });

new Worker(f2, { type: "function" });