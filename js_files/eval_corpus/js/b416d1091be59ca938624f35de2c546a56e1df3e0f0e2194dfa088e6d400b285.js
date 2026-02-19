
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        const v5 = {};

        return a1;

    }

    const v6 = f4();

    const v7 = f4();

    f4();

    Map(a3);

    const t5 = "byteOffset";

    t5[9] = "byteOffset";

    function F12(a14, a15) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F12(a1, Map);

    const v17 = a1();

    const v18 = v17.__defineGetter__;

    v18(f0, a2, f0);

    function f20() {

        const v21 = {};

        return v18;

    }

    const v22 = f20();

    v22.f = v22;

    const v23 = f20();

    v23.b = v23;

    const v24 = v17();

    const v25 = v24[3];

    v25[0] = v25;

    const v26 = [3,13,-536870912,6,512,-268435456];

    const t30 = v26.keys;

    t30(v7, v24);

    v26[1];

    const v30 = [1073741823,1073741825,-46433,-1981471400,8,150907829,6];

    const v32 = v24[65535];

    v32.d = v32;

    const v34 = f0(v26, /\u0060/mdvs, F12);

    v34.h = v34;

    Float32Array();

    const v37 = new Float32Array();

    const v38 = v37.constructor;

    v38(f0, v38, v6, v30);

    Uint16Array.length = Uint16Array;

    const v41 = new Uint16Array();

    const t44 = v41.findLastIndex;

    t44(f0, v38, "byteOffset", Float32Array);

    let v44 = 4096;

    v44--;

    const v46 = v44 % v44;

    v46 * v46;

    Uint8Array.length;

    const v50 = Uint8Array.length;

    v50 ^ v50;

    const v53 = 55 >> 55;

    v53 * v53;

    const v55 = v53 - v53;

    v55 >> v55;

    const v57 = v17.findLastIndex;

    let v58;

    try { v58 = v57(v17, v17, f0); } catch (e) {}

    const v59 = v58 ?? v58;

    v59 ?? v59;

    function f61(a62, a63, a64, a65) {

        return v41;

    }

    function f66(a67) {

        return a67;

    }

    return f0;

}

const v71 = new Worker(f0, { type: "function" });

v71.getMessage(Worker, Worker, v71, v71, v71);