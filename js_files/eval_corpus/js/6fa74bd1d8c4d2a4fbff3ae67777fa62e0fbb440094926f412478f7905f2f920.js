
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}

function f2(a3, a4) {

    const v6 = [0.2577902317551829,1000000000000.0,-0.0];

    const v7 = [-5.0,-4.0];

    const v8 = [0.30727188819323914];

    const v10 = constructor();

    const v11 = v10.eval(v10);

    const v12 = constructor(v11, v11);

    function F13(a15, a16, a17) {

        if (!new.target) { throw 'must be called with new'; }

        a16[1];

        a17--;

        this.g = a15;

        const v22 = new Date();

        v22.setSeconds("YAjmL", "YAjmL");

        const v25 = eval("56829");

        const v27 = new Int8Array("56829", v25, v25);

        v27 == eval;

    }

    const v29 = new F13(v6, v7);

    const t21 = v29.constructor;

    const v31 = new t21(F13, v7);

    const t23 = v31.g;

    new t23(v8, v12, constructor);

    function F34(a36, a37, a38) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f39(a40) {

        return v11;

    }

    C1.onmessage = this;

    return f39;

}

new Worker(f2, { type: "function" });