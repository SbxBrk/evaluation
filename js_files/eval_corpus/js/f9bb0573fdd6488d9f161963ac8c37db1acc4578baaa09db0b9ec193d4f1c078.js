
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5() {

        return a2;

    }

    const v6 = f5();

    const v7 = f5();

    const t5 = "byteOffset";

    t5[9] = "byteOffset";

    function F9(a11, a12) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F9(f0, a2);

    const v14 = a1();

    const t13 = v14.__defineGetter__;

    const v16 = t13(v7, v6);

    function f17() {

        return this;

    }

    const v18 = [-750.2644733542634];

    const v19 = [-21603.41681207728,0.0,1.0,-4.0,-3.1704553645229616,-2.220446049250313e-16,8.539133097682312e+307,-460.6081428209417];

    function f20(a21, a22) {

        const v23 = { [v18]: v18 };

    }

    const v24 = f20(f0, a3);

    const v25 = f20(v24, f17);

    function f26(a27, a28) {

        return a1;

    }

    const v29 = f26(v19, v24);

    class C30 {

    }

    function f31(a32, a33, a34, a35) {

        return this;

    }

    const t34 = f31(f26, a3, v6, C30);

    t34(v25);

    const v38 = [-2.220446049250313e-16];

    const v39 = {};

    const t38 = {};

    t38.c = v38;

    const v41 = f17();

    const v43 = Symbol.dispose;

    const v45 = {

        value: v29,

        [v43]() {

        },

    };

    using v46 = v45;

    v41.b = v41;

    const v47 = f17();

    const v48 = v47[3];

    v48[0] = v48;

    const v49 = [3,13,-536870912,6,512,-268435456];

    const v50 = v49.keys;

    v49[1];

    const v53 = v47[65535];

    v53.d = v53;

    function* f54(a55, a56, a57, a58) {

        return yield 90;

    }

    f0(v18, f54(f17, v24, C30, v16), v14);

    const t60 = v50.constructor;

    t60();

    for (const v66 in 10) {

    }

    let v67 = 4096;

    v67--;

    const v69 = v67 % v67;

    v69 * v69;

    const v72 = Uint8Array.length;

    v72 ^ v72;

    const v75 = 55 >> 55;

    v75 * v75;

    const t72 = v14.findLastIndex;

    const v78 = t72();

    const v79 = v78 ?? v78;

    v79 ?? v79;

    function f81(a82) {

        return f0;

    }

    this.onmessage = f81;

    return C30;

}

new Worker(f0, { type: "function" });