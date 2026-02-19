
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakMap();

function f2(a3) {

    a3?.constructor;

    const v11 = {

        p(a6) {

            const t0 = {};

            t0.b = WeakMap;

            const v8 = {};

            v8.b = WeakMap;

            v8.g = WeakMap;

            const v9 = {};

            v9.b = WeakMap;

            v9.g = WeakMap;

            v9.f = this;

            const v10 = {};

            v10.b = WeakMap;

            v10.g = WeakMap;

            v10.c = a6;

            return v1;

        },

    };

    v11[71] = v11;

    return v11;

}

const v12 = f2();

const v13 = f2();

const v19 = [];

[v13,v1,v19,v12,v19];

[-4n,1000000.0,v19,-28202.58015942166,-4n];

class C23 {

}

try { C23.bind(f2); } catch (e) {}

function f25(a26, a27) {

    for (const v28 in C23) {

        a27[8] = v28;

    }

    const v30 = [2.220446049250313e-16];

    const v34 = new Int32Array(2257);

    for (const v35 of v34) {

        try { v30.flatMap(); } catch (e) {}

    }

    v34.b = -1.0693571138154426e+307;

    6 ?? "toString";

    return a27;

}

const v41 = new Worker(f25, { type: "function" });

try { v41.terminateAndWait(); } catch (e) {}