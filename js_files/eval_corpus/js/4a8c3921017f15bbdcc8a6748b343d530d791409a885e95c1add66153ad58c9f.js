
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function F2() {

    if (!new.target) { throw 'must be called with new'; }

    this.f = -65536;

}

let v8 = 65537;

v8--;

function F11() {

    if (!new.target) { throw 'must be called with new'; }

    this.b = -15;

}

class C15 extends F11 {

    #c = 2147483647;

}

try { C15.p(); } catch (e) {}

new C15();

257 | 257;

class C22 {

}

const v23 = C22.__defineGetter__;

try { v23(4096, "log10"); } catch (e) {}

C22.constructor;

const t23 = C22.constructor;

new t23();

const v28 = [];

function f29() {

    const v39 = {

        ...v28,

        ...v28,

        e: 33992,

        g: C22,

        valueOf() {

            const t0 = "dNd";

            t0[2699094064] -= v28;

            let v34;

            try { v34 = Math.log(); } catch (e) {}

            v34 * v34;

            1073741824 * 1073741824;

            ~Math;

            return "dNd";

        },

    };

    const v40 = v39.valueOf();

    v40[1] = v40;

    const v41 = delete F0.e;

    v41 || v41;

    const v44 = Symbol.dispose;

    const v46 = {

        [v44]() {

            return this;

        },

    };

    using v47 = v46;

}

const v48 = [0.6173674748384999,0.4843527456056588,0.4268048802033223,1.724877971600809e+308,-778701.8116784396];

v48[2] = v48;

for (let v49 = 0; v49 < 100; v49++) {

    f29();

}