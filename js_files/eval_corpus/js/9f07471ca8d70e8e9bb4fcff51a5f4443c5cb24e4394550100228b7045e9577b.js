
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-8.77267714489645,-1.0,0.008330069543734608,-5.0,-1e-15,0.6153736757899007,-2.0];

function f1(a2, a3, a4) {

    f1({ __proto__: v0 });

    return a4;

}

new Worker(f1, { type: "function" });