
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v6 = {

        [-0.0](a4) {

            super.valueOf();

        },

        g: -0.0,

        [Infinity]: Infinity,

    };

    return Infinity;

}

class C7 extends f0 {

    #b = f0;

    constructor(a9) {

        super();

        const v13 = constructor(constructor).Float16Array;

        const v18 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

        const v19 = new v13(v18);

        v19.set(v19.toReversed());

        try {

        const t0 = "m";

        t0();

        } catch (e) {}

        try { f0["m"](); } catch (e) {}

    }

}

new C7(f0);

new C7();