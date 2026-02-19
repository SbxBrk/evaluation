
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2() {

    if (!new.target) { throw 'must be called with new'; }

    function f4(a5, a6) {

        this.onmessage = undefined !== this;

    }

    new Worker(f4, { type: "function" });

    const t6 = "1073741823";

    delete t6.length;

}

new F2();