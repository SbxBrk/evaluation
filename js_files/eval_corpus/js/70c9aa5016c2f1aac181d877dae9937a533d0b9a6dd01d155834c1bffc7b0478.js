
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1() {

    return C0;

}

class C2 {

}

C2.toJSON = f1;

function f3(a4, a5) {

    return C0;

}

const v8 = [C2];

new Worker(f3, { arguments: v8, type: "function" });