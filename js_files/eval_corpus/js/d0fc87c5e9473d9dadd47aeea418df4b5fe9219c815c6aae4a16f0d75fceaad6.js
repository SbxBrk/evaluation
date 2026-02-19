
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #e;

    static [-2.0];

}

const v4 = new C3(C3, -30754);

class C5 {

}

function F7(a9, a10) {

    if (!new.target) { throw 'must be called with new'; }

    this.e = -2.0;

    this.e = a9;

}

const v11 = new F7(Date);

const t13 = v11.e;

const v13 = new t13(C5);

v13.getFullYear();

new C3(v4, v4);

class C16 {

    static #g = v4;

    #f = C3;

}

new C16();

new C16();

new C16();

const v22 = new Date();

function f23(a24) {

    const v26 = /r(?:foo)+/dgiy;

    function F27(a29, a30, a31) {

        if (!new.target) { throw 'must be called with new'; }

    }

    ("valueOf").replace(v26, F27);

    const v35 = new Int8Array(4294967296);

    const v36 = v35[32];

    try { v36.toString(Uint32Array); } catch (e) {}

    return 2.0;

}

v22.valueOf = f23;

v22.setUTCSeconds(v22, 4294967296);