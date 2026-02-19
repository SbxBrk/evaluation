
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    (typeof [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).padStart(4294967296);

    return a2;

}

const v10 = { type: "function" };

const v11 = new Worker(f0, v10);

v11.getMessage(v10);