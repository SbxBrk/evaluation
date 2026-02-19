
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

new F0();

function F3(a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

new F3();

class C12 {

}

const v13 = C12.call;

v13 ?? v13;

let v18 = -593004773n;

v18--;

function f21() {

    return F0;

}

const t17 = f21.constructor;

new t17();

new BigUint64Array();

new Int16Array();

new Uint8Array();

class C38 {

    #e;

    static [-2.0];

}

const v39 = new C38();

function F41(a43, a44) {

    if (!new.target) { throw 'must be called with new'; }

    this.e = -2.0;

    this.e = a43;

}

const v45 = new F41(Date);

const t33 = v45.e;

const v47 = new t33();

v47.getFullYear();

new C38();

class C50 {

    static #g = v39;

    #f = C38;

}

new C50();

new C50();

new C50();

const v56 = new Date();

function f57(a58) {

    ("valueOf").replace(/r(?:foo)+/dgiy);

    const v64 = new Int8Array(4294967296);

    const v65 = v64[32];

    try { v65.toString(Uint32Array); } catch (e) {}

    return 2.0;

}

v56.valueOf = f57;

v56.setUTCSeconds(v56);

new Int16Array(4294967295, 4294967295, 4294967295);