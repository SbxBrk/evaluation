
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

const v1 = [958396113,15,1936631027,-40555740];

function f5(a6, a7, a8) {

    function f10(a11) {

        const v13 = Symbol.dispose;

        const v15 = {

            value: this,

            [v13]() {

            },

        };

        using v16 = v15;

    }

    this.onmessage = f10;

    return this;

}

const v19 = [v1,v0];

new Worker(f5, { arguments: v19, type: "function" });