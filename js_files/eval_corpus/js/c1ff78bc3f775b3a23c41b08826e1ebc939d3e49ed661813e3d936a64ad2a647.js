
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [883.7967816167729,0.0,906.1659564798256,-295849.6858688098,637.5725149016016,2.9203318646961573e+307,-3.732955405700751e+307,1000000000000.0,1e-15,1000000000.0];

function f1(a2, a3, a4) {

    return a3;

}

const v7 = [v0];

new Worker(f1, { arguments: v7, type: "function" });