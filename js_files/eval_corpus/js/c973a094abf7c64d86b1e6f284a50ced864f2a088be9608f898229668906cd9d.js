
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Array(1384);

function f3(a4, a5) {

    const v6 = a5?.forEach;

    try { new v6(1384); } catch (e) {}

    a4[534] = v2;

    a5[190] = 1384;

    const v12 = {

        get c() {

            let v9;

            try { v9 = new a5(Array); } catch (e) {}

            return v9;

        },

        d: 1384,

        [a4](a11) {

            this.__proto__ = v2;

            return a5;

        },

        g: a4,

        1417: a4,

        h: a5,

        c: Array,

    };

    return v12;

}

const v13 = f3(v2, v2);

const v15 = Symbol.toStringTag;

Symbol.for(v15.description);

v13[v15] = v2;

const v19 = f3(v2, v13);

const v20 = f3(v13, Array);

function F21(a23, a24, a25) {

    if (!new.target) { throw 'must be called with new'; }

    const v26 = a25?.c;

    try { new v26(f3); } catch (e) {}

    this.f = a25;

    this.h = 1384;

}

F21.d = F21;

new F21(v20, f3, v19);

const v29 = new F21(v19, v13, v13);

const v30 = new F21(v13, v2, v20);

const v31 = v30?.constructor;

try { new v31(v15, v29, v15); } catch (e) {}

/\p{General_Category=Decimal_Number}+/mudsgy;

/7+/mdviy.dotAll;

/A/dvsy;

[2740,10000,-23895,-256,19022];

[1073741825,-3555];

[268435440,-128,-844894399];

let v40 = 28323n;

v40--;

function f44() {

    return 268435441n;

}

2.0 >> 2.0;

-994934470 !== -994934470;

function F53(a55, a56) {

    if (!new.target) { throw 'must be called with new'; }

    a56++;

    this.h = v19;

    this.h = -994934470;

}

new F53(-200880448, -862140428);

new F53(-862140428, -200880448);

class C61 extends Uint8Array {

}

C61.f = C61;

const v62 = new C61();

const v63 = { ...v62 };

function f64(a65) {

    function f66() {

        const v68 = Math.round(Math);

        function F69(a71, a72) {

            if (!new.target) { throw 'must be called with new'; }

            a71--;

            a72 ?? a72;

        }

        try { F69(F69, v68); } catch (e) {}

        const v76 = new F69(v68);

        const v77 = v76?.constructor;

        try { new v77(a65, 268435441n); } catch (e) {}

        return v76;

    }

    const v79 = f66();

    try { v79.constructor(v63, f66); } catch (e) {}

    const v82 = f66()?.constructor;

    try { new v82(f66, f66); } catch (e) {}

    return f66;

}

const v84 = f64();

v84.e = v84;

function f85() {

    9.396405209640847 >> 9.396405209640847;

    const v94 = {

        set b(a91) {

            a91.g = this;

            super[a91] = -7;

            gc();

        },

        h: 9.396405209640847,

        [1118926866]: -7,

        ...-7,

        [9.396405209640847]: -7,

    };

    return v94;

}

try { f85(); } catch (e) {}

const v96 = f85();

v96[1118926866] = v96;

f85();

f85();

[9223372036854775807,-56190,7,-4294967297,2147483649,9223372036854775807,3];

const v100 = [1073741824,17331];

let v101;

try { v101 = v100.reduce(v100); } catch (e) {}

v101 ?? v101;

const v103 = [10,1073741825,16,-2,9007199254740992,-1,3];

try { v103.some(v103); } catch (e) {}

-918985725 & -918985725;

[-60038,1024,1,3,-6,-58621];

const v110 = [4294967295];

v110[0] = v110;

const v111 = [-2147483648,10,10000,4294967297];

try { v111.unshift(f3); } catch (e) {}

const v113 = v111[3];

function f114(a115, a116, a117) {

    a116 ?? a116;

    undefined ?? undefined;

    function f126(a127) {

    }

    const v128 = f126.length;

    v128 / v128;

    function f130(a131, a132, a133) {

    }

    const v134 = Array(v128);

    v134[0] = v113;

    try { v134.map(f126); } catch (e) {}

    class C136 {

        constructor(a138, a139) {

            v134["getUTCHours"]("getUTCHours", f130);

        }

    }

    C136.a = f114;

    C136.a = C136;

}

class C142 extends f114 {

}

C142.caller = C142;

C142.c = v100;

function F143(a145, a146) {

    if (!new.target) { throw 'must be called with new'; }

}

const v147 = {};

const v153 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x09,

    0x02, 0x60, 0x01, 0x7E, 0x01, 0x6F, 0x60, 0x00, 0x00, 0x02,

    0x19, 0x01, 0x07, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x73,

    0x0D, 0x69, 0x6D, 0x70, 0x6F, 0x72, 0x74, 0x5F, 0x30, 0x5F,

    0x76, 0x31, 0x34, 0x39, 0x00, 0x00, 0x03, 0x02, 0x01, 0x01,

    0x04, 0x01, 0x00, 0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07,

    0x06, 0x01, 0x02, 0x77, 0x30, 0x00, 0x01, 0x09, 0x01, 0x00,

    0x0A, 0x16, 0x01, 0x14, 0x02, 0x01, 0x7E, 0x01, 0x6F, 0x42,

    0x81, 0x80, 0x80, 0x80, 0x04, 0x21, 0x00, 0x20, 0x00, 0x10,

    0x00, 0x21, 0x01, 0x0B,

])),

{ imports: {

    import_0_v149: Symbol,

} });

const v154 = v153.exports;

class C155 {

    get c() {

    }

}

v154.w0();