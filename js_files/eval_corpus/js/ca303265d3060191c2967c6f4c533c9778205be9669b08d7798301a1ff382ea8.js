
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int32Array(Int32Array);

const v4 = [Int16Array,104];

const v5 = [v4,v4,v1];

function F6() {

    if (!new.target) { throw 'must be called with new'; }

}

const v8 = new F6();

v8.toJSON = v5;

function f9(a10) {

    return f9;

}

const v13 = [v8];

new Worker(f9, { arguments: v13, type: "function" });