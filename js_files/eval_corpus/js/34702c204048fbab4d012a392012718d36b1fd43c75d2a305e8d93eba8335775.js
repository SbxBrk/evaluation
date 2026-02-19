
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.f = 268435456;

}

[];

[F0,F0,F0,F0];

const v5 = [-Infinity,-1.2677287050728925e+308,0.26674598815677075,2.0];

const v9 = new Uint8Array();

function f10() {

    function f12(a13) {

    }

    const v14 = [4,-61572,9,1957989437,1073741824,128,-2];

    v14[2] = v14;

    const v16 = Symbol.toPrimitive;

    const v17 = v16.description;

    v14[v16] = f12;

    function f18() {

        return v17;

    }

    const v19 = Symbol.toPrimitive;

    v14[v19] = f18;

    let v20;

    try { v20 = v14(); } catch (e) {}

    const v21 = v20 ?? v20;

    const v23 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];

    const v24 = v23.fill;

    v24.bind(f10, v21, f10, v17, f10);

    v5[7] = 160;

    const v30 = new ArrayBuffer(1000, { maxByteLength: 3222602596 });

    new DataView(v30);

    const v33 = v24.call(4294967296);

    const v34 = v33.toLocaleString();

    try { v34.toWellFormed(v19, f10); } catch (e) {}

    const v36 = v33.toPrecision();

    v36 ?? v36;

    const v40 = {

        valueOf(a39) {

        },

    };

    const v41 = v40.valueOf();

    v41 ?? v41;

    function f43(a44, a45) {

        return v23;

    }

    const v46 = f43();

    const v48 = Date.UTC();

    const v49 = v48 / v48;

    for (let v50 = 0; v50 < 5; v50++) {

        const v51 = v14[v50];

        const v52 = v51 / v51;

        v52 >>> v52;

        const v54 = /Aa|bc/mdi;

        function f55(a56, a57) {

            return v16;

        }

        v54.constructor = f55;

        v54.toString = Date;

        v54.test(v54);

        const v59 = [-1000000000.0,1.0,1e-15,1000000000000.0,-0.0,-81.27764816663489,-2.220446049250313e-16,-538337.8488971952];

        const v60 = [-1000000000000.0];

        const v61 = [0.6391853894844364,-1e-15,-2.220446049250313e-16,-1000000000000.0,-2.220446049250313e-16,3.0,-Infinity,0.8034773752977487,-5.0,222661.86602641921];

        new WeakMap();

        [-0.0,-8.140776129981373e+307,-2.0,-2.3561614679408823e+307];

        const v65 = [1.2415723397903414e+308];

        [-1.7976931348623157e+308,1.7976931348623157e+308,561.252093406986,7.183065723833376,614204.0537707112,-5.288260361762525e+307,1.7976931348623157e+308];

        for (const v68 of v17) {

            v40.__proto__;

        }

        v9[WeakMap] = v65;

        v20 < v59 ? v20 : v59;

        let v72 = -1358322647;

        Math.atanh(v61);

        Math.sqrt(v60);

        const v77 = 946.0788051493657 << v65;

        Math.trunc();

        v72++;

        v61 / v77;

        new BigUint64Array(1000);

        new Float32Array(234);

        let v87 = new WebAssembly.Tag({parameters: ["f32", "i64", "i64", "i32", "f32", "f32", "i64", "f64", "i32", "f64"]});

        const v88 = {};

        const v91 = [Uint16Array,1000];

        const v92 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));

        v92 << v91;

        const v94 = v54.constructor;

        v94.e = v46;

        v94.e = v94;

        class C96 extends WeakMap {

        }

        try { new C96(); } catch (e) {}

        const v98 = [v51,-163530867,v51];

        const v99 = v98?.copyWithin;

        try { new v99(v51, v51); } catch (e) {}

        v98[1] = v98;

    }

    return v49;

}

f10();

f10();

%OptimizeMaglevOnNextCall(f10);

f10();