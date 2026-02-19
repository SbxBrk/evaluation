
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return a1;

    }

    f4?.entries?.constructor;

    this.externalizeString("-4294967297");

    return a3;

}

const v13 = new Worker(f0, { type: "function" });

v13.getMessage();