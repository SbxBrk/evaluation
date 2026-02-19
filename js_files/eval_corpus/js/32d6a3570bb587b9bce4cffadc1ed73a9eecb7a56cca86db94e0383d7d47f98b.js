
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

    }

    const v5 = f4();

    f4();

    const v7 = f4();

    Map(a1);

    const t6 = "byteOffset";

    t6[9] = "byteOffset";

    function F11(a13, a14) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F11(v5);

    const v16 = a1();

    const v17 = v16?.__defineGetter__;

    let v18;

    try { v18 = v17(v7); } catch (e) {}

    function f19() {

    }

    const v20 = f19();

    v20.f = v20;

    const v21 = f19();

    v21.b = v21;

    const v22 = f19();

    const v23 = v22[3];

    v23[0] = v23;

    const v24 = [3,13,-536870912,6,512,-268435456];

    const v25 = v24.keys;

    v25(v7, f0, v25, f0, v18);

    const v28 = v22[65535];

    v28.d = v28;

    const v29 = /\u0060/mdvs;

    const v30 = f0(v16, f0, a2);

    v30.h = v30;

    const v32 = new Float32Array();

    const t35 = v32.constructor;

    t35();

    const v36 = new Uint16Array();

    const t38 = v36.findLastIndex;

    t38(v16, v20, v16);

    let v39 = 4096;

    v39--;

    const v41 = v39 % v39;

    v41 * v41;

    const v44 = Uint8Array.length;

    v44 ^ v44;

    const v47 = 55 >> 55;

    Uint16Array(/\u0034?/my);

    v47 - v47;

    const v51 = v16.findLastIndex;

    v51(v29, v51, v51, v24);

    function f53(a54, a55, a56, a57) {

    }

    f53();

    function f59(a60) {

        return f59;

    }

    return v44;

}

new Worker(f0, { type: "function" });