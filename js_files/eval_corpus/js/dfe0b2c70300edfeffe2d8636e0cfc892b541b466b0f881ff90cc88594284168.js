
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const t1 = "65537";

    t1[3] = "65537";

    const v8 = {

        g: "c",

        m(a5) {

            [] = a5;

            return super.a.__proto__;

        },

        ..."c",

        ..."c",

        __proto__: "c",

        ["65537"]: 1.2199407602620908e+308,

        16: "c",

    };

    return v8;

}

f0();

f0();

const v11 = f0();

-(-4294967295);

1073741823 >> 1073741823;

("p")[0];

class C21 extends f0 {

    [v11] = -2147483649;

    static o(a23, a24, a25, a26) {

        Reflect.construct(f0, [], f0);

        return a25;

    }

    static #valueOf(a31, a32, a33) {

        try {

            this.#valueOf("p", 1073741823);

        } catch(e35) {

        }

        super.m("p", -4294967295);

        const t34 = "p";

        t34[4] = a31;

        return "iterator";

    }

}

try { new C21(); } catch (e) {}

new C21();

new C21();

new C21();

function f41(a42, a43, a44) {

    function F45(a47, a48) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f49(a50, a51) {

        function f52(a53, a54, a55) {

            let v56 = new WebAssembly.Memory({ initial: 6, address: 'i32' });

            return a50;

        }

        const v57 = f52();

        f52();

        f52();

        return v57;

    }

    Object.defineProperty(F45, "valueOf", { writable: true, configurable: true, enumerable: true, value: f49 });

    for (let i = 0; i < 50; i++) {

        F45 | 3;

    }

    return f41;

}

f41.length = f41;

const v65 = new Worker(f41, { type: "function" });

v65.getMessage(v65, f41, Worker);