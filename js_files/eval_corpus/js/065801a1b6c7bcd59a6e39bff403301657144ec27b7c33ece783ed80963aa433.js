
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 11;

class C3 {

    static #o(a5) {

        let v8 = 9223372036854775807;

        Math.floor("boolean");

        v0 | a5;

        let v11 = v0--;

        const v12 = --v11;

        ++v8;

        v12 ?? v11;

        return this;

    }

    #d;

    static #b = v0;

}

const v15 = new C3();

const v16 = new C3();

const v17 = new C3();

function f18(a19, a20, a21) {

    const v28 = {

        get g() {

            v0++;

            const v27 = %WasmArray();

            a20[C3] *= a20;

            return v0;

        },

        ["boolean"]: a20,

        [v16]: "boolean",

        b: a19,

        __proto__: C3,

        d: v0,

    };

    return v28;

}

f18(f18("symbol", C3, v17), v16, C3);

f18(C3, f18, v15);

const v36 = new Float64Array();

v36.constructor;

const v41 = 536870889n + 536870889n;

const v43 = [-58284,14,-1073741824,7947,-1,255];

for (let i = 0; i < 25; i++) {

    function F44(a46, a47, a48) {

        if (!new.target) { throw 'must be called with new'; }

        a47--;

        let v50;

        try { v50 = this.constructor(this, this, F44); } catch (e) {}

        v50 ?? v50;

        let v52 = a47 ?? a47;

        v52--;

        const v54 = a48?.global;

        ("valueOf").anchor().search();

        [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];

        function f59() {

        }

        [-983.5358627331157,0.5495627215473591,-1000000.0,-0.5076567772789726,0.16127806890355467];

        with (/M.A\P{Decimal_Number}?/msgiy) {

            for (let v62 = 0; v62 < 5; v62++) {

                f59();

            }

        }

        const v64 = v54?.constructor;

        try { v64(a47); } catch (e) {}

        let v66;

        try { v66 = v54(Uint32Array, v41, 257, v54, v36); } catch (e) {}

        v66 ?? v66;

        this.resizable = v43;

    }

    new F44(F44, 4294967295n, v43, v0, v16);

    new F44(F44);

}

[-335.59245625425365,0.13364395361475534,3.2852605351999274e+306];