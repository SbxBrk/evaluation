
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    function f4(a5) {

        ("undefined").trimLeft();

    }

    this.onmessage = f4;

}

const v9 = [];

new Worker(f1, { arguments: v9, type: "function" });

gc();