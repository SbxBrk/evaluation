
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {

    function f6() {

        return Float32Array;

    }

    const v7 = f6();

    const v9 = Map();

    const t6 = "byteOffset";

    t6[9] = "byteOffset";

    function F11(a13, a14) {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v15 = F11();

    const v16 = a3(f2, Map, F11);

    const v17 = v16?.__defineGetter__;

    try { v17(f6, v7); } catch (e) {}

    function f19() {

        return f19;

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

    v25(Float32Array, v15, v7, v9, v7);

    v24[1];

    const v29 = v22[65535];

    v29.d = v29;

    const v30 = /\u0060/mdvs;

    f2();

    const v32 = new Float32Array();

    const t34 = v32.constructor;

    t34();

    function f35(a36, a37, a38) {

        return a3;

    }

    f35();

    const v40 = new Uint16Array(v16, v9);

    const t41 = v40.findLastIndex;

    t41(v30);

    let v43 = 4096;

    v43--;

    const v45 = v43 % v43;

    v45 * v45;

    const v48 = Uint8Array.length;

    v48 ^ v48;

    const v51 = 55 >> 55;

    const v52 = v51 - v51;

    v52 >> v52;

    const t51 = v16.findLastIndex;

    const v55 = t51();

    const v56 = v55 ?? v55;

    v56 ?? v56;

    function f58(a59, a60, a61, a62) {

        return a62;

    }

    f58(f58, v25, Float32Array, v32);

    return f2;

}

new Worker(f2, { type: "function" });