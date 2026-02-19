
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

    static {

        try { this.constructor(1); } catch (e) {}

        super.g;

    }

    h = "unicode";

    set b(a8) {

        function f9() {

            function f11(a12) {

                ~"unicode";

            }

            this.onmessage = f11;

            try {

                this.fill("unicode", 1, true, this);

            } catch(e16) {

            }

        }

        const v19 = [];

        new Worker(f9, { arguments: v19, type: "function" });

    }

}

C3.prototype = C3;

const v22 = new C3();

v22.b = v22;

new C3();

new C3();

const v27 = new Int16Array(230);

try { v27.keys(); } catch (e) {}

new BigInt64Array(1);

const v34 = new Int8Array(127);

v34[126];

let v37 = ([-2147483648,10,10000,4294967297])[3];

v37--;

function f39(a40, a41, a42) {

    try { Array.isArray(a42); } catch (e) {}

    function f45(a46) {

        return a46;

    }

    const v47 = f45.length;

    v47 + v47;

    const v49 = Array(v47);

    let v50;

    try { v50 = v49.map(a42); } catch (e) {}

    v50 ?? v50;

    v49[0] = v37;

    v49.map(f45);

    return v37;

}

class C53 extends f39 {

}

new C53();

const v55 = new C53();

const v56 = v55?.constructor;

try { new v56(); } catch (e) {}

%OptimizeFunctionOnNextCall(f39);

f39(v37, v37, f39);