
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    #a;

    get d() {

        try { this.valueOf(this, this, -1e-15, 3.0); } catch (e) {}

        const v7 = Symbol.dispose;

        const v9 = {

            value: this,

            [v7]() {

                return 3.0;

            },

        };

        using v10 = v9;

        return v10;

    }

}

const v11 = new C3();

const v12 = new C3();

try { v12.constructor(); } catch (e) {}

const v14 = new C3();

function F15(a17, a18) {

    if (!new.target) { throw 'must be called with new'; }

    const v19 = this?.__defineGetter__;

    try { new v19(v14, a18); } catch (e) {}

    this.d = a18;

}

try { new F15(-8.443880652580053e+307, F15); } catch (e) {}

const v22 = new F15(v11, 3.0);

new F15(v22, -8.443880652580053e+307);

new F15(v22, -1e-15);

const v27 = Uint32Array.toLocaleString();

v27[37] = v27;

/I?/mugiy.flags;

function f30() {

}

try { f30(); } catch (e) {}

function f32(a33, a34) {

}

function f35(a36, a37, a38) {

    function f39(a40, a41, a42) {

        a40.bind(a42);

        a41 ?? a41;

        a40.g = a40;

        return f35;

    }

    f39.caller = f39;

    const v45 = f39(f39);

    const v49 = delete Uint16Array[gc];

    v49 || v49;

    new Int8Array(a37);

    const v53 = new Uint16Array();

    const v55 = Symbol.name;

    const v60 = new Int32Array();

    function f61(a62, a63, a64) {

        a63.e = a63;

        const v70 = {

            [Set](a66, a67) {

            },

            f: a63,

            valueOf() {

                return a62;

            },

            d: 9,

            next() {

                return Set;

            },

        };

        return a63;

    }

    f61(4, f61);

    const v72 = f61(v60, v60);

    %OptimizeFunctionOnNextCall(f61);

    f61(f61, v72);

    try { v55.link(a37); } catch (e) {}

    const v76 = {

        get f() {

            return f30;

        },

    };

    v53[v27] = 12;

    const v77 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];

    let v78;

    try { v78 = v77.reduceRight(v45); } catch (e) {}

    v78 ?? v78;

    class C81 extends Date {

        static {

        }

    }

}

f35(f30, f32);

f35();

%OptimizeFunctionOnNextCall(f35);

f35();