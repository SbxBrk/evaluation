
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    16 = -227.16162338878325;

}

const v2 = new C1();

const t4 = -2.0;

const v5 = (delete t4.g).__proto__;

function f6(a7, a8, a9) {

    return C1;

}

const v12 = [v2,v5];

new Worker(f6, { arguments: v12, type: "function" });