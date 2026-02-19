
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    set g(a1) {

    },

};

const v3 = [v2];

function f4(a5, a6, a7) {

    function f9(a10) {

        `1qj${a10}h`;

        return f4;

    }

    this.onmessage = f9;

    return a7;

}

const v14 = [v3];

new Worker(f4, { arguments: v14, type: "function" });