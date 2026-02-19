
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v17 = {

    [BigInt64Array](a12, a13) {

        super.a *= 4;

    },

};

function f18() {

    const v28 = {

        [0.3523583302332207](a22, a23) {

            delete undefined[f18];

        },

    };

    return 7;

}

new Worker(f18, { type: "function" });