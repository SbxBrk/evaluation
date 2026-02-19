
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.0,-1.7976931348623157e+308,-5.0,1.6411040919430135,-1.1816523793457786e+308,-3.0057733783327523];

function f1(a2, a3, a4) {

    return a3;

}

new Worker(f1, { arguments: v0, type: "function" });