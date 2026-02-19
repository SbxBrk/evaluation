
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /Pa\n/mdvsgi;

const v1 = /a\p{Script_Extensions=Greek}/mdsgi;

function f2(a3, a4) {

    v1["test"]();

}

v1[Symbol.toPrimitive] = f2;

class C9 {

    constructor(a11, a12) {

        super[v1] = v0;

        gc();

    }

}

new C9();

new C9();