
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    693;

    static #m(a5, a6) {

        a5 %= -38934n;

        a6.c = -38934n;

        return this;

    }

    [-38934n];

    static f = 268435439n;

    static b = -38934n;

    static #e = 268435439n;

    static [-2] = 268435439n;

    #c;

    static c = 16n;

}

C3.g = C3;

const v7 = new C3();

const v8 = new C3();

const v9 = v8?.__defineSetter__;

try { new v9(-38934n, 16n); } catch (e) {}

const v11 = new C3();

class C12 extends C3 {

    static f = 268435439n;

    static o(a14, a15, a16, a17) {

        a16 << v8;

        return C3;

    }

    1;

    static [-38934n] = v8;

    static toString(a20, a21, a22, a23) {

        const e = this;

        let v25;

        try { v25 = new a21(v8, a22, v7, this, e, 16n); } catch (e) {}

        v7[8] = v11;

        a21.valueOf = v25;

        return v11;

    }

}

try { C12.o(268435439n, 16n, 268435439n, 268435439n); } catch (e) {}

const v27 = new C12();

v27[693];

const v29 = new C12();

v29[693] = v29;

const v30 = new C12();

v30[693];

function f32() {

    return v27;

}

const v33 = /ab|c[(?:a?)+]/di;

v33.dotAll = v33;

/0*/sg;

/h6ca??O/vs;

/Q/musgi;

try { new Uint8ClampedArray(f32, Uint8ClampedArray, v8); } catch (e) {}

const v41 = new Float32Array(512);

const v42 = v41.join(Uint8ClampedArray);

const v43 = v42.search(v42);

v43 ^ v43;

gc();

gc();