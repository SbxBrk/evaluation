
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

const v4 = v2.fill.call(4294967296);

function f5(a6, a7, a8) {

    return a6;

}

const v11 = [127,v2,v4];

new Worker(f5, { arguments: v11, type: "function" });