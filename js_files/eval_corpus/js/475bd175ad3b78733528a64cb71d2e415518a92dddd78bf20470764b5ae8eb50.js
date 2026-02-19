
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        return a1;

    }

    const v5 = f4();

    const v6 = f4();

    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];

    for (let v8 = 0; v8 < 5; v8++) {

        const v9 = v7[v8];

        const v10 = v9 != v9;

        function f11(a12, a13, a14) {

            Number.isInteger();

        }

        f11(v10, f0, a1);

        f11();

        v10 || v10;

    }

    const t17 = "byteOffset";

    t17[9] = "byteOffset";

    function F21(a23, a24) {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v25 = a1();

    function f26() {

    }

    const v27 = f26();

    v27.f = v27;

    const v28 = f26();

    v28.b = v28;

    const v29 = v25();

    const v30 = v29[3];

    v30[0] = v30;

    const v31 = [3,13,-536870912,6,512,-268435456];

    const t33 = v31.keys;

    const v33 = t33(v6, v29);

    const v34 = [1073741823,1073741825,-46433,-1981471400,8,150907829,6];

    const t34 = 65535;

    t34.d = 65535;

    const v37 = f0(v31, /\u0060/mdvs, F21);

    v37.h = v37;

    const v39 = Float32Array();

    function f40() {

        return f40;

    }

    const v41 = v39.constructor;

    v41(f0, v41, v5, v34);

    const v44 = new Uint16Array();

    const t47 = v44.findLastIndex;

    t47();

    let v47 = 4096;

    v47--;

    const v49 = v47 % v47;

    v49 * v49;

    const v52 = Uint8Array.length;

    v52 ^ v52;

    const v55 = 55 >> 55;

    const v56 = v55 - v55;

    v56 >> v56;

    const t57 = v25.findLastIndex;

    return t57(f0, f0, f0, v33);

}

const v63 = new Worker(f0, { type: "function" });

v63.getMessage();