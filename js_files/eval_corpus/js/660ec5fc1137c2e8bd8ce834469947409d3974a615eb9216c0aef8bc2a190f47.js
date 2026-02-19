
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];

const v1 = { [v0]: v0 };

function f2() {

    return v1;

}

const v3 = f2();

const v4 = f2();

class C5 {

    9 = v3;

    [f2] = v4;

}

const v6 = new C5();

function f7(a8, a9) {

    return v4;

}

const v12 = [v6];

new Worker(f7, { arguments: v12, type: "function" });