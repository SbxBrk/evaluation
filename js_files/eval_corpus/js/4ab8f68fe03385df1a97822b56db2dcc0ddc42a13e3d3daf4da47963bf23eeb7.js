
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

const v1 = { [v0]: v0 };

class C2 {

    9 = v1;

}

const v3 = new C2();

function f4(a5, a6) {

    class C7 {

    }

    return a5;

}

const v10 = [v3];

new Worker(f4, { arguments: v10, type: "function" });