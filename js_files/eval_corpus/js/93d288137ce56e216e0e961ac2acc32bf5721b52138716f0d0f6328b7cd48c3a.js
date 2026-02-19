
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {

    if (!new.target) { throw 'must be called with new'; }

}

const v3 = new F1();

function F4(a6) {

    if (!new.target) { throw 'must be called with new'; }

    a6.b = false;

}

new F4(v3);

function f8(a9, a10, a11) {

    return a11;

}

const v14 = [v3];

new Worker(f8, { arguments: v14, type: "function" });