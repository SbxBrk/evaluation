
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    const t1 = -1;

    t1.__proto__ = 536870888n;

    return 2147483647;

}

f2();

f2();

class C10 {

    static #n(a12) {

        this.__proto__ = this;

        delete this[7];

    }

}

const v14 = new C10();

const v15 = new C10();

const v16 = new C10();

function f19(a20, a21, a22, a23) {

    function f24() {

        function f25() {

        }

        let v26 = 0;

        ([2.0,0.0,-4.0,1.7976931348623157e+308,-Infinity,-1.7711996825261416e+308,1.7976931348623157e+308,2.2250738585072014e-308,-934187.265878425]).toLocaleString(a22);

        while ((() => {

                const v30 = v26 !== 30271;

                !v30;

                return v30;

            })()) {

            v26++;

        }

        new BigUint64Array(129);

        const v39 = new Int8Array(7);

        try { Uint32Array.apply(Uint32Array, v39); } catch (e) {}

        const v42 = new WeakMap();

        v42.delete(v42);

        class C44 {

        }

        function f45(a46) {

        }

    }

    f24();

    f24("getDay", a23);

    f24();

    const v53 = {

        set c(a51) {

            return this;

            const t1 = "number";

            t1[a21] = v15;

            a51();

        },

        10: a20,

        h: "number",

        g: a20,

        h: v16,

        c: a22,

    };

}

const v54 = f19("getDay", v14, "number", v16);

f19();

f19("getDay", v14, "number", "-4294967297");

function f57(a58, a59, a60) {

    class C61 {

    }

    function f63(a64, a65, a66) {

        const v67 = { a: Int8Array };

        return Int8Array;

    }

    %OptimizeFunctionOnNextCall(f63);

    const v68 = new C61();

    const v69 = v68.constructor;

    new v69();

    new v69(a58);

    ([0.10281860495791983,-882934.3575712838,5.086074806086066e+307,1000000000.0,477.97019146969615,-2.2250738585072014e-308,34410.487750383676,Infinity,-1.1265646683982815e+308]).keys();

    this.decodeURIComponent(v68);

    return v69;

}

f57(v54, v54, v54);