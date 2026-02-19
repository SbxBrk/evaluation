
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    return {};

}

const v3 = f0(f0);

const v6 = new Proxy(v3, { ownKeys: f0 });

v6.toJSON = v6;

function f7(a8, a9) {

    return a8;

}

const v12 = [v3];

new Worker(f7, { arguments: v12, type: "function" });