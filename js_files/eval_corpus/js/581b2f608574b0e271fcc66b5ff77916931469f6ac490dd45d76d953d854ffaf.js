
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(o(?<a>.))/usg;

function f1(a2, a3) {

    return f1;

}

v0.toString = f1;

function f4() {

    return f4;

}

class C5 {

    constructor(a7, a8, a9) {

        ("prototype").replaceAll(v0, a7);

    }

}

const v12 = new C5();

const t14 = v12.constructor;

new t14(f4);