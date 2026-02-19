
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Set();

function f2() {

    let [v3] = v1;

    function f4() {

        let v5 = 0.006747058553866703;

        const v9 = {

            __proto__: f4,

            f: v5,

            toString(a7, a8) {

                ({"h":v5,} = a8);

                return this;

            },

        };

        return f2;

    }

    f4();

    const v31 = {

        set g(a12) {

        },

        p(a14, a15) {

            const v16 = this.__lookupGetter__;

            v16.d = v16;

            v16.length = v16;

            /Qh[xyz]\p{Nd}/musgy.constructor.escape("1520502532").normalize();

            function f22() {

                return ("unscopables").endsWith("unscopables");

            }

            f22();

            f22();

            try { v16("1520502532"); } catch (e) {}

            return a15[0][0].small();

        },

    };

    try { v31.p(f2); } catch (e) {}

    const t34 = [];

    t34[128] = v31;

    v31["p"]("p", "p");

    return f2;

}

const v36 = f2();

f2();

const v38 = /\u{12345}\u{23456}/dvi;

function f39(a40, a41) {

    %OptimizeFunctionOnNextCall(v36);

    v36();

}

v38.toString = f39;

class C43 extends Set {

    [v38] = v38;

}