
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.42192757835758177,0.3195563544359089,-541.0538150030144];

const v2 = /(aT)/mudgiy;

function f3(a4, a5) {

    function f6(a7) {

        return a7;

    }

    try { v2(f3, f6); } catch (e) {}

    class C9 {

        static get e() {

        }

        #p(a12) {

        }

        [v2] = v2;

        static ["c"];

    }

    const v18 = {

        [v0](a14, a15) {

        },

        set d(a17) {

        },

    };

    function F19(a21) {

        if (!new.target) { throw 'must be called with new'; }

    }

    F19(F19);

    const v23 = %WasmArray();

    Object.defineProperty(v23, f3, { configurable: true, value: v23 });

    const t27 = 0;

    t27();

    function F26(a28) {

        if (!new.target) { throw 'must be called with new'; }

    }

    class C29 extends F26 {

    }

    return v2;

}

new Worker(f3, { type: "function" });