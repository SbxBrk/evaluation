
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Array(15);

function F3() {

    if (!new.target) { throw 'must be called with new'; }

}

const v7 = new Proxy(v2, {});

function f8(a9, a10) {

    return a10;

}

const v13 = [F3,v7];

new Worker(f8, { arguments: v13, type: "function" });