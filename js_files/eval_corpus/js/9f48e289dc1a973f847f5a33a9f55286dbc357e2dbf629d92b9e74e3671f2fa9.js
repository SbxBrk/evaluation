
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v10 = {

        get a() {

            [1e-15,2.0,-5.0,-1000000000.0,4.0,7.449204861313089e+307,3.0];

            [0.0,-1.7976931348623157e+308,-2.945203460673569,0.0,-2.5577218708066193e+307,-5.0];

            [-2.2250738585072014e-308,-421818.0154981266,813248.6949048089,-1000.0,-1000000.0,0.1427271862720071,-1000000000.0,7.1795574821400585];

            [3.0,1000000000000.0,7.13385699995176,-1.7976931348623157e+308,-9.791511859564073,-123.95380484842144,-9.30214749890536,-1.7976931348623157e+308];

            return [-96819.6408225774,5.0,2.0587377240155148e+307,-2.113328195840632,0.0,-245.13187052465594,1.7976931348623157e+308,-2.2250738585072014e-308,-1.7976931348623157e+308,2.0];

        },

        __proto__: "c",

    };

}

f0();

const v12 = f0();

const v13 = f0();

const v14 = [2.0,448266.5259851329,-1000000000000.0,-808278.4433249077,-758729.4397120485,-1.301757539813311e+308,-285852.4286437889,-1000000.0];

[-1.5324195739054882e+308,2.236825249219446e+305,-9.63575314567075,NaN];

const v16 = [735.9748858534961,0.6782005328661195,-1.7976931348623157e+308,0.622824953527253,Infinity,-213857.82628720568,-2.220446049250313e-16];

class C17 {

    static valueOf(a19, a20, a21, a22) {

        try { a22(v12, v14, a21, this, v13); } catch (e) {}

        function F24(a26, a27) {

            if (!new.target) { throw 'must be called with new'; }

            this.e = v16;

        }

        new F24(a22, v12);

        new F24(v13, a20);

    }

}

const v30 = new C17();

new C17();

const v34 = new Array(16);

v34[0] = v30;

const v37 = new BigUint64Array(9);

function f39(a40, a41) {

    function f43(a44) {

        new Uint16Array(3180);

        new Float64Array(128);

        new Int32Array(243);

    }

    a40 & v34;

}

const v57 = [v34,v34];

const v58 = { arguments: v57, type: "function" };

v58.flushDenormals = v37;

new Worker(f39, v58);

new Uint16Array(1373);

new Float32Array(5);

[-1e-15,Infinity,0.7650702614307044,267.5005053259979,3.0,-918.4368417349833,2.220446049250313e-16];

[139565.37350167008];

[0.016329825806466136,217.63193176922505,-1000.0,-1000000000000.0];

new Uint16Array(64);

class C81 {

    constructor(a83, a84) {

        ~a84;

        try { new WeakMap(); } catch (e) {}

        const v88 = new WeakMap();

        let v89;

        try { v89 = a84(v88); } catch (e) {}

        v89 ?? v89;

    }

    static #c;

    static [910.406317046934] = 910.406317046934;

    b;

    static #o(a96) {

        function F97(a99) {

            if (!new.target) { throw 'must be called with new'; }

            this.e = this;

        }

        const v100 = new F97(a96);

        const v101 = new F97(v100);

        const v102 = new F97(v101);

        return v102;

    }

}

const v103 = new C81(910.406317046934, 9);

v103[9];

const v105 = new C81(v103, 910.406317046934);

new Uint8Array(4);

new Float64Array(188);

const v114 = new Int16Array(10);

function f115() {

    function f117(a118) {

        a118 >>> a118;

        function F120(a122, a123) {

            if (!new.target) { throw 'must be called with new'; }

            this.c = v105;

        }

        try { new F120(9, a118); } catch (e) {}

        new F120(v105, v105);

        new F120(v103, v105);

        return f117;

    }

    let v127 = f117(-4294967295);

    [v127] = v114;

    const v134 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

        0x02, 0x60, 0x01, 0x7E, 0x01, 0x6F, 0x60, 0x00, 0x00, 0x02,

        0x19, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

        0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

        0x76, 0x31, 0x33, 0x30, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01,

        0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

        0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00,

        0x0A, 0x16, 0x01, 0x14, 0x02, 0x01, 0x7E, 0x01, 0x6F, 0x42,

        0x81, 0x80, 0x80, 0x80, 0x04, 0x21, 0x00, 0x20, 0x00, 0x10,

        0x00, 0x21, 0x01, 0x0B,

    ])),

    { imports: {

        import_0_v130: Symbol,

    } });

    v134.exports.w0();

    const v137 = ("e")?.split;

    try { new v137("-551030177", -4294967295); } catch (e) {}

    return v127;

}

const v139 = f115();

v139 * v139;

%OptimizeMaglevOnNextCall(f115);

const v141 = f115();

v141 * v141;

new Uint8Array(268435439);

new Uint8ClampedArray(64);

Math.exp(0.006747058553866703);