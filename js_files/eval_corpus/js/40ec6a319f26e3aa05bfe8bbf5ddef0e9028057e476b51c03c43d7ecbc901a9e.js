
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(o(?<a>.))/usg;

function f1() {

    return v0;

}

class C2 {

    constructor(a4, a5, a6) {

        ("prototype").replaceAll(v0, a4);

    }

}

const v9 = new C2();

const t10 = v9.constructor;

new t10(f1);