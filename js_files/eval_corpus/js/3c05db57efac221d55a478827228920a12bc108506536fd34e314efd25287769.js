
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {

    ...Uint8Array,

    get a() {

        this.p22 = this;

    },

    ...Uint8Array,

    h: Uint8Array,

};

function f3(a4, a5) {

    return Uint8Array;

}

const v8 = [v2];

new Worker(f3, { arguments: v8, type: "function" });