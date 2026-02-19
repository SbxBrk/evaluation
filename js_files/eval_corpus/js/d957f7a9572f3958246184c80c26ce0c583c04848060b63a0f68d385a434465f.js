
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f10(a11, a12, a13) {

    function f15() {

        const v18 = { [2.220446049250313e-16]: "fYthV", __proto__: "fYthV" };

    }

    const v19 = f15();

    f15();

    const v21 = f15();

    Map();

    const t5 = "byteOffset";

    t5[9] = "byteOffset";

    function F27(a29, a30) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F27(v19, "X");

    const v32 = a11();

    const v33 = v32?.__defineGetter__;

    try { v33(v21, v19); } catch (e) {}

    function f35() {

        const v38 = { __proto__: "5vs9K", 8: -2147483649, ..."5vs9K", a: -2406 };

    }

    const v39 = f35();

    v39.f = v39;

    const v40 = f35();

    v40.b = v40;

    const v41 = f35();

    const v42 = v41[3];

    v42[0] = v42;

    const v43 = [3,13,-536870912,6,512,-268435456];

    const v44 = v43.keys;

    try { v44(); } catch (e) {}

    v43[1];

    [1073741823,1073741825,-46433,-1981471400,8,150907829,6];

    const v51 = v41[65535];

    v51.d = v51;

    const v52 = /\u0060/mdvs;

    const v53 = f10();

    v53.h = v53;

    Float32Array(Float32Array);

    const v56 = new Float32Array();

    const v57 = v56.constructor;

    try { v57(); } catch (e) {}

    Uint16Array.length = Uint16Array;

    const v61 = new Uint16Array(2);

    const v62 = v61.findLastIndex;

    try { v62(v52); } catch (e) {}

    let v64 = 4096;

    v64--;

    const v66 = v64 % v64;

    v66 * v66;

    Uint8Array.length;

    const v70 = Uint8Array.length;

    v70 ^ v70;

    const v73 = 55 >> 55;

    v73 * v73;

    const v75 = v73 - v73;

    v75 >> v75;

    const v77 = v32.findLastIndex;

    let v78;

    try { v78 = v77(); } catch (e) {}

    const v79 = v78 ?? v78;

    v79 ?? v79;

    function f81(a82, a83, a84, a85) {

        a85 & a85;

        -(a84--);

        return v73;

    }

    try { f81("byteOffset", "byteOffset", "X", "byteOffset"); } catch (e) {}

    "maxByteLength" == "maxByteLength";

    function f92(a93) {

    }

    this.onmessage = f92;

}

new Worker(f10, { type: "function" });