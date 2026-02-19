
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const v9 = ([-268435456,/\u0034?/mdvs,WeakSet,[2.0,0.10902179727929118,-9.453220237815431e+307,1.158932377720401e+307,4.0,839426.2335999038,-2.220446049250313e-16,0.17422560225957207,Infinity]]).toLocaleString();

    v9.matchAll(v9);

    return f0;

}

const v14 = new Worker(f0, { type: "function" });

v14.getMessage();