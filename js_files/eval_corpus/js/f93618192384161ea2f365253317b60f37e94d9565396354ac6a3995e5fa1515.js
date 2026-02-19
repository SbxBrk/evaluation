
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v2 = Symbol.iterator;

const v4 = {

    [v2]() {

    },

};

const v7 = Array(152);

new Worker(C0, { arguments: v7, type: "function" });