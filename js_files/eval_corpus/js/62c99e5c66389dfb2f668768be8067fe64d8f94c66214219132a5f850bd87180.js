
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    constructor(a5, a6) {

        const v7 = this?.constructor;

        try { new v7("number", "number"); } catch (e) {}

        a6.prototype;

        a5 >>> a5;

        const v13 = ("number" != super.e) & -3;

        v13 ^ v13;

    }

    n(a16, a17) {

        ("c").normalize("NFKD");

    }

}

new C3(-3, C3);

const v22 = new C3(-3, -49910);

v22.n();

const v24 = new C3("number", C3);

const t17 = v24.constructor;

new t17(C3, -49910);