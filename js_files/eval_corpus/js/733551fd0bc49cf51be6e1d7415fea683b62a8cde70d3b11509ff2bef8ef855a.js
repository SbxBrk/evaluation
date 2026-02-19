
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    function f3(a4) {

        return a4;

    }

    const v5 = f3();

    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];

    const v8 = Symbol.toPrimitive;

    let v10;

    try {

    const t0 = 16n;

    v10 = t0(16n, f2, v5, 16n);

    } catch (e) {}

    try { v10(); } catch (e) {}

    const v13 = [-268435456,35055,-4294967297,561981768,-21132,-1];

    function f14() {

        return Symbol;

    }

    `4294967295${647512162n}1073741824${f14}bdP${16n}d${v13}arguments`;

    const v16 = v8.description;

    function f17() {

        return Uint8Array;

    }

    v6[Symbol] = f17;

    let v18;

    try { v18 = v6(f14, f14, 6); } catch (e) {}

    const v19 = v18 ?? v18;

    let v20 = 4294967296;

    v20--;

    const v23 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;

    const v24 = v23.bind(f2, v19);

    v24.name = v24;

    const v26 = {};

    let v27 = 1000;

    v27--;

    const v29 = new ArrayBuffer();

    new DataView(v29);

    function f32(a33, a34) {

        return f32;

    }

    const v35 = v23.call(v20);

    const v36 = v35.toLocaleString();

    let v37;

    try { v37 = v36.toWellFormed(6, v18, 6, 6); } catch (e) {}

    v37[10] = v37;

    const v38 = v35.toPrecision();

    const v39 = v38 ?? v38;

    v39[1] = v39;

    const v40 = {};

    const v41 = v40.valueOf(v13);

    v41 ?? v41;

    function f43(a44, a45) {

        return a44;

    }

    f43(DataView, v20);

    const v49 = new Uint32Array(4096);

    try {

        for (let [v50,,v51] of v49) {

        }

    } catch(e52) {

    }

    for (let v53 = 0; v53 < 5; v53++) {

        const v54 = Symbol.dispose;

        const v56 = {

            [v54]() {

            },

        };

        using v57 = v56;

        const v58 = v6[v53];

        const v59 = v58 / v58;

        v59 >>> v59;

        const v61 = /Aa|bc/mdi;

        function f62(a63, a64) {

            return a63;

        }

        const v65 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];

        const v66 = [-1000000000000.0];

        const v67 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];

        const v69 = [1.2415723397903414e+308];

        for (const v71 of v16) {

            v40.__proto__;

        }

        const t81 = 6;

        t81[WeakMap] = v69;

        const v73 = v18 < v65;

        !v73;

        const v75 = v73 ? v18 : v65;

        v75.copyWithin(Uint8Array, v75);

        let v77 = -1358322647;

        Math.sqrt(v66);

        const v80 = 946.0788051493657 << v69;

        v77++;

        v67 / v80;

        let v83 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f32", "f32", "i64", "f64", "i32", "f64"]});

        const v84 = {};

        const v85 = [6,6,6,6];

        const v86 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        const v87 = v86.constructor;

        try { v87(); } catch (e) {}

        v86 << v85;

        v61.constructor;

        class C91 extends WeakMap {

        }

    }

    return v49;

}

f2();

f2();

%OptimizeMaglevOnNextCall(f2);

f2();