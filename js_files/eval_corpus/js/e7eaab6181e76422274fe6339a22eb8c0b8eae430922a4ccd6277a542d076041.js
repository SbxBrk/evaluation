
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static {

        try { this.toString(); } catch (e) {}

        this.d = this;

        %VerifyType(this);

        [-1000000000.0];

        function f7(a8) {

            function f9(a10) {

                return f9;

            }

            try { Math.expm1(13226); } catch (e) {}

            const v13 = Math.round(Math);

            function F14(a16, a17) {

                if (!new.target) { throw 'must be called with new'; }

                this.f = f9;

            }

            const v18 = new F14();

            const t17 = v18.constructor;

            const v20 = new t17(v13, f9);

            const v21 = v20?.constructor;

            try { new v21(Math, F14); } catch (e) {}

            return v20;

        }

        f7.g = f7;

        const v23 = f7(f7);

        const v24 = f7();

        const v25 = v24?.__defineSetter__;

        try { new v25(13226, v24); } catch (e) {}

        %OptimizeFunctionOnNextCall(f7);

        const v28 = f7(v23)?.__defineSetter__;

        try { new v28(-2, f7); } catch (e) {}

        [-468.3812471280719,-308916.2383769901,-1e-15,-1.0,-498288.41760093166,0.33150478981728426,2.220446049250313e-16,-9.066397720286549,1000000000000.0,3.0];

        const v32 = ([401353.6545786238,399.10010620222647,-181078.4256643909])?.entries;

        try { new v32(); } catch (e) {}

    }

    n(a35, a36) {

        this[this] = a36;

        return;

        let v37;

        try { v37 = new this(13226, ...-2, this, this, 1870912355); } catch (e) {}

        const v39 = Symbol.dispose;

        const v41 = {

            value: 13226,

            [v39]() {

                return 13226;

            },

        };

        using v42 = v41;

        return v37;

    }

}

const v43 = new C3();

const v44 = v43?.constructor;

try { new v44(); } catch (e) {}

const v46 = new C3();

try { v46.n(13226, -2); } catch (e) {}

new C3();

undefined ?? undefined;

new Uint8ClampedArray(3);

new Int32Array(3);

1 > 1;

const v60 = Array(1);

const t60 = "boolean";

t60[1] = "boolean";

const v62 = ("boolean").length;

v60.length %= v62;

try { this(v62); } catch (e) {}