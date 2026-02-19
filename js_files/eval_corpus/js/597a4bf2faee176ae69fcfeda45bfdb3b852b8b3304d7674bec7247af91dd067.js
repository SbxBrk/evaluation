
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return -1.0;

}

const v3 = Symbol.toPrimitive;

let v4 = -14;

v4++;

function f6(a7, a8) {

}

function f9() {

    return v4;

}

f6[Symbol] = f9;

class C10 {

}

let v15 = 4527n;

v15--;

class C18 {

}

const v20 = 512 >> 512;

const v22 = new BigUint64Array();

const v24 = new BigUint64Array(3916);

function f25(a26, a27, a28) {

    a28 ?? a28;

    const v30 = a26 ?? a26;

    v30 ?? v30;

    a28 ?? a28;

    const v33 = a27 ?? a27;

    v33 ?? v33;

    const v35 = v24[185];

    new Date();

    const v43 = {

        p(a40, a41) {

            let v42 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            return v42;

        },

    };

    v43["p"]().type();

    delete v3[-2];

    v35 ^ v35;

    ~v35;

    function f51(a52, a53, a54) {

        WeakSet();

        const v57 = { ...f51 };

    }

    const v58 = f51?.bind;

    try { v58(f0); } catch (e) {}

    let v60;

    try { v60 = new v58(Uint8ClampedArray); } catch (e) {}

    v60 ?? v60;

    const v62 = a26 ?? a26;

    v62 ?? v62;

    let v64 = 1024;

    v64--;

    Uint16Array.length;

    function f68(a69) {

        return v64;

    }

    try { f68(10); } catch (e) {}

    Uint16Array.toString = f68;

    const v71 = a28 ?? a28;

    const v72 = v71 ?? v71;

    v72 ?? v72;

    class C76 {

        static [v20] = 16;

        [257];

    }

    try {

    const t0 = 7;

    t0();

    } catch (e) {}

    let v78;

    try { v78 = new C76(); } catch (e) {}

    v78[257] = v78;

    const v82 = {

        [a26](a80, a81) {

        },

    };

    try { v82.toLocaleString(); } catch (e) {}

    try { v82.undefined(Map, v22); } catch (e) {}

    v82.undefined(v62);

}

f25();

f25();

%OptimizeFunctionOnNextCall(f25);

f25();