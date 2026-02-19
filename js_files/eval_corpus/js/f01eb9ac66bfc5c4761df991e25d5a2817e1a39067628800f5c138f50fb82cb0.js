
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    const t1 = -2.0;

    return (delete t1.g).__proto__;

}

const v4 = f1();

function f5(a6, a7, a8) {

    return a8;

}

const v11 = ["function",f1,v4];

new Worker(f5, { arguments: v11, type: "function" });