
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array();

function F2() {

    if (!new.target) { throw 'must be called with new'; }

}

const v6 = new Proxy(v1, {});

function f7(a8, a9) {

    return v1;

}

const v12 = [F2,v6];

new Worker(f7, { arguments: v12, type: "function" });