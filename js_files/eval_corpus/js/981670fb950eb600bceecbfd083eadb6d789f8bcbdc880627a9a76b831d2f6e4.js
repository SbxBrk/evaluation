
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ("58543").split(/(?:a{5,1000000}){3,1000000}/mdvg);

    return a1;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage("function");