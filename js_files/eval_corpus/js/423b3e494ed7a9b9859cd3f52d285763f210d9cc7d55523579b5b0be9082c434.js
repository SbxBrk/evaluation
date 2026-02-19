
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 1000000000.0 << 1000000000.0;

function f3(a4, a5, a6) {

    function f7() {

    }

    const v8 = f7();

    const v10 = Map();

    function F11(a13, a14) {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v15 = F11(v2, v2);

    const v16 = {};

    const v17 = v10();

    const t12 = 860843.7116809138;

    const v18 = t12(v2, v17, v17, 860843.7116809138);

    function f19() {

        return v15;

    }

    const v20 = f19();

    v20.f = v20;

    const v21 = f19();

    v21.b = v21;

    const v22 = f19();

    const v23 = v22[3];

    v23[0] = v23;

    const v24 = [3,13,-536870912,6,512,-268435456];

    const v25 = v24.keys;

    v25(v8, f3, v25, f3, v18);

    const v28 = v22[65535];

    v28.d = v28;

    const v29 = /\u0060/mdvs;

    const v30 = f3(860843.7116809138, a6, v17);

    v30.h = v30;

    const t32 = a6.constructor;

    const v32 = t32();

    const v34 = Uint16Array(v2, 65535, v2);

    v2 >>> v2;

    function f36() {

        const v37 = { ...v24 };

        return f36;

    }

    const t40 = v34.findLastIndex;

    t40();

    let v40 = 4096;

    v40--;

    const v42 = v40 % v40;

    const v43 = v42 * v42;

    const v44 = v32.length;

    v44 ^ v44;

    const v47 = 55 >> 55;

    const v48 = [1e-15,562.309261146313,864.3604778917506,-1.9228435914876396,-2.4043499449922656,-678.1493094769717,-635.0804687050013,NaN,-Infinity];

    function f49() {

        const v54 = {

            ["p"](a52, a53) {

                a52 >>>= this;

            },

        };

        return v43;

    }

    class C55 extends f49 {

        n(a57) {

        }

    }

    for (let i60 = 0, i61 = 10; i61; i60++, i61--) {

    }

    const v68 = new C55();

    typeof v68 === "number";

    Uint16Array(v48);

    const v73 = v47 - v47;

    v73 >> v73;

    const t68 = v17.findLastIndex;

    const v76 = t68(v29);

    return v76 ?? v76;

}

new Worker(f3, { type: "function" });