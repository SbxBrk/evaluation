
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    4294967296;

}

const v1 = new C0();

const v4 = {

    ...Uint8Array,

    get a() {

        this.p22 = this;

    },

    ...v1,

};

function f5(a6, a7) {

    return Uint8Array;

}

const v10 = [v4];

new Worker(f5, { arguments: v10, type: "function" });