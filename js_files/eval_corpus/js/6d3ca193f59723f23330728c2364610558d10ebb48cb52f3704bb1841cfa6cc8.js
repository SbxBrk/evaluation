
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f5() {

    }

    const v6 = f5();

    f5();

    const v8 = f5();

    Map(a3);

    const t6 = "byteOffset";

    t6[9] = "byteOffset";

    function F13(a15, a16) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F13(v6, "X");

    const v18 = a1();

    const v19 = v18?.__defineGetter__;

    let v20;

    try { v20 = v19(v8); } catch (e) {}

    function f21() {

    }

    const v22 = f21();

    v22.f = v22;

    const v23 = f21();

    v23.b = v23;

    const v24 = f21();

    const v25 = v24[3];

    v25[0] = v25;

    const v26 = [3,13,-536870912,6,512,-268435456];

    const v27 = v26.keys;

    try { v27(v8, f0, v27, f0, v20); } catch (e) {}

    v26[1];

    const v31 = v24[65535];

    v31.d = v31;

    const v32 = /\u0060/mdvs;

    const v33 = f0();

    v33.h = v33;

    const v35 = new Float32Array();

    const v36 = v35.constructor;

    try { v36(); } catch (e) {}

    const v40 = new Uint16Array(2);

    const v41 = v40.findLastIndex;

    try { v41(v32); } catch (e) {}

    let v43 = 4096;

    v43--;

    const v45 = v43 % v43;

    v45 * v45;

    const v48 = Uint8Array.length;

    v48 ^ v48;

    const v51 = 55 >> 55;

    const v52 = [1e-15,562.309261146313,864.3604778917506,-1.9228435914876396,-2.4043499449922656,-678.1493094769717,-635.0804687050013,NaN,-Infinity];

    /[a\s]/mvi;

    /\u0034?/my;

    Uint16Array(v52);

    const v56 = v51 - v51;

    v56 >> v56;

    const v58 = v18.findLastIndex;

    let v59;

    try { v59 = v58(v32, v58, v58, v26, v58); } catch (e) {}

    const v60 = v59 ?? v59;

    v60 ?? v60;

    function f62(a63, a64, a65, a66) {

        return v51;

    }

    try { f62("byteOffset", "byteOffset", "X", "byteOffset"); } catch (e) {}

    function f68(a69) {

        return f68;

    }

    this.onmessage = f68;

    return f0;

}

new Worker(f0, { type: "function" });