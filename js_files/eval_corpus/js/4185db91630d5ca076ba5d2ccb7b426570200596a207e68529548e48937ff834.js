
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.0,1000000000000.0,1000000.0];

v0[2896] = /\p{Nd}Cmpa\ScJ(x)(x)(x)\3+/mdvsgiy;

function f2(a3) {

    return v0;

}

const v6 = [v0];

new Worker(f2, { arguments: v6, type: "function" });