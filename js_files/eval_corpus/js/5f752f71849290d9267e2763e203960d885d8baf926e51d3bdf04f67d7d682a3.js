
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    p(a5) {

        super.f;

        Uint8ClampedArray(6);

        new Uint32Array(4);

        const v15 = new BigInt64Array(232);

        return v15;

    }

    static [-1748734470];

}

const v16 = new C3();

const v17 = new C3();

function F21(a23, a24) {

    if (!new.target) { throw 'must be called with new'; }

    this.f = 60385;

}

const v25 = new F21(v17, C3);

new F21(v25, v17);

new F21(v16, v17);

function f29() {

    function f30(a31) {

    }

    Math.cbrt(23588);

    f30 ** f30;

}

f29();

function f38(a39) {

    new Int8Array(255, 255, a39);

    for (let i = 0; i < 10; i++) {

        function f43(a44, a45, a46) {

        }

        const v49 = new Float64Array(512);

        for (const v52 in v49) {

            Array(1820);

        }

    }

    return f38;

}

function f55(a56, a57) {

    function F59() {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f61(a62, a63) {

        const v65 = Symbol.dispose;

        const v67 = {

            [v65]() {

            },

        };

        using v68 = v67;

        return v68;

    }

    for (let v69 = 0; v69 < 5; v69++) {

        const v71 = "p" + v69;

        const v72 = [];

        function F75(a77, a78) {

            if (!new.target) { throw 'must be called with new'; }

        }

        function f79(a80, a81) {

            const v82 = a80 ?? a80;

            const v83 = v82 ?? v82;

            v83 ?? v83;

            const v87 = {

                d: -2.2250738585072014e-308,

                set e(a86) {

                },

            };

            v87.d = v87;

            const v88 = v87.constructor;

            try { v88.hasOwn(13, v72); } catch (e) {}

            try { v88.preventExtensions(a81); } catch (e) {}

            let v91;

            try { v91 = v88(); } catch (e) {}

            v91.e;

            v91 << v91;

        }

        f79(v72, v72);

        %OptimizeFunctionOnNextCall(f79);

        constructor[v71] = v69;

    }

}

f55(f38);

%OptimizeFunctionOnNextCall(f55);

f55();

f38(f38);