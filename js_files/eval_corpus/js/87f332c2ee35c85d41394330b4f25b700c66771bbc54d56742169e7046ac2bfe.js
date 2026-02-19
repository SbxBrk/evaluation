
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    ([-0.0,Infinity,1000.0,-2.2250738585072014e-308,6.515111043080832,-249953.84499981604,-620975.1810870401,-6.345939653726408e+307,1e-15]).toLocaleString(a3, a2).replace(/((?<a>.)\k<a>Vv?)/musi);

    return f0;

}

const v11 = new Worker(f0, { type: "function" });

v11.getMessage("function");