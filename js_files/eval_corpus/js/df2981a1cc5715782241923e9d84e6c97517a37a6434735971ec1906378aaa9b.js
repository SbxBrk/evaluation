
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,0.5643757452773596,5.0,-3.0,Infinity,-2.220446049250313e-16,1.6550544609103175e+308,1e-15,2.0,3.110570251370479];

const v1 = [254751.50215841038,-1.3707156997911793e+308];

const v2 = [1.6390347300918871e+308,-776.6529515969231,7.149648170782385,Infinity,-10198.616162860184,0.441558666302601,259.06657928842947,-2.220446049250313e-16];

class C3 {

    #o(a5, a6) {

        function f7(a8) {

            return this;

        }

        class C9 extends f7 {

            get d() {

                const v12 = Symbol.dispose;

                const v14 = {

                    [v12]() {

                    },

                };

                using v15 = v14;

            }

            10000;

        }

        a6 = v2;

        function f16() {

            let v17;

            try { v17 = C3(a6, f16, v1); } catch (e) {}

            try { a5(a6, C9, this, f16, v17); } catch (e) {}

            function F19(a21, a22, a23, a24) {

                if (!new.target) { throw 'must be called with new'; }

                this.b = v1;

            }

            F19(v1, v0, a6, v0);

            F19(v1, a5, C3);

            Object.defineProperty(C9, 2074639025, { writable: true, enumerable: true, set: f7 });

            v1[a5];

            return v0;

        }

        Object.defineProperty(C9, this, { enumerable: true, get: f16 });

        try {

            v0.#o(v1);

        } catch(e29) {

        }

        return v2;

    }

    static a;

    9 = v1;

    [v2] = v0;

    static [v2];

}

const v30 = new C3();

new C3();

const v32 = new C3();

let [v35,v36] = v0;

v30.d = v1;

try {

    const v37 = [4294967296,v1,v0,v32,536870888];

    const v38 = `

    `;

    v32.n(v32, v37);

} catch(e40) {

}