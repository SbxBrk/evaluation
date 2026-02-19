
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}

try { C2.call(); } catch (e) {}

new C2();

const v5 = new C2();

v5.constructor;

let v8 = undefined;

const v9 = {};

v9.g = v9;

v8 = v9;

function f10() {

    const v14 = {

        o(a12, a13) {

        },

    };

}

function f18() {

    const v20 = Symbol.dispose;

    const v22 = {

        [v20]() {

        },

    };

    v22.b = v22;

    using v23 = v22;

    function f25(a26, a27, a28, a29) {

        a26 / a26;

        a29 >>> a29;

        return a27;

    }

    f25(-2.0, f10, 512, -7.934380451229542e+307);

    const v33 = { a: -4294967295 };

    v33.a;

    Math.log2([536870912,4] >> 45324);

    const v40 = v33.a;

    v40 | v40;

    v33.b = v33;

    return v22;

}

f18();

f18();

%OptimizeMaglevOnNextCall(f18);

f18();