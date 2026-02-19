
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(8);

const v5 = new Uint8Array(1952);

const v8 = new BigUint64Array(1024);

const v9 = [v8,Uint8Array,Uint8Array,Uint8Array,v8];

const v10 = [v2,v2,v2,v5,v9];

const v11 = [v10,v9,v10];

function f12() {

    return v11;

}

Object.defineProperty(v9, v9, { set: f12 });

[255,-16,12];

[49972,-5,1073741823,9,48002,-1039739199,1073741825,4,9312,128];

const v15 = [-4096,-1024,-8107,-268435456,4294967296,129,3,5,2005463791];

const t13 = {};

t13.c = v5;

const v17 = {};

v17.c = v5;

v17.e = v9;

const v18 = {};

v18.c = v5;

v18.e = v9;

v18.b = v11;

const v19 = {};

v19.c = v5;

v19.e = v9;

v19.b = v15;

[2.1478335542596429e+307,-1000000.0,1.0,-2.2250738585072014e-308,-842359.1503232339];

[-2.2250738585072014e-308,-7.97323817884261];

[0.5077590428493871,1.707630766603412e+308];

/(x)(x)(x)\1/dsy;

/[^pO4+]/mdvs;

/Da\nb\bcI(?:a*)+xyz{1,32}/musi;

const v26 = [-392.1670610987562,-989456.2486692398];

[-2.220446049250313e-16,-215.1888621844471];

[1000000.0,-746839.5158801626,9.798852453127427e+307,1.7976931348623157e+308,201.36273949218003,0.9102168477458839,-1.0];

function F29(a31, a32, a33, a34) {

    if (!new.target) { throw 'must be called with new'; }

    this.f = a33;

    this.b = a33;

    this.h = v26;

}

new F29();

class C36 extends F29 {

}

new C36();

let v38 = undefined;

function f39() {

    const v40 = [4,-61572,9,1957989437,1073741824,128,-2];

    let v41 = -4294967295;

    [v38,v41] = v40;

    v41[1];

    const v44 = Symbol.dispose;

    const v46 = {

        value: v41,

        [v44]() {

        },

    };

    using v47 = v46;

    const v48 = Symbol.dispose;

    const v50 = {

        [v48]() {

        },

    };

    using v51 = v50;

}

f39();

f39();

%OptimizeMaglevOnNextCall(f39);

f39();