
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    const t1 = ([4,-61572,9,1957989437,1073741824,128,-2]).__proto__;

    t1[0] = -9.669007513562892e+307;

    return f0;

}

const v10 = new Worker(f0, { type: "function" });

v10.getMessage();