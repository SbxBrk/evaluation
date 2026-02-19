
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-163.4152532802242,2.220446049250313e-16,139.5256938293419,-241624.46579662687,1.0,7.00714742499722e+307];

function f1(a2, a3) {

    const v5 = this.createExternalizableString;

    try { new v5(); } catch (e) {}

}

f1();

class C8 extends f1 {

    constructor(a10, a11) {

        super();

        v0.length = 8;

    }

}

new C8();

const v15 = [,v0];

function f17(a18, a19) {

}

function f21(a22, a23) {

    function f25(a26) {

    }

    this.onmessage = f25;

    Uint8Array % a22;

}

new Worker(f21, { arguments: v15, type: "function" });

new Worker(f17, { type: "function" });