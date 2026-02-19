
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    const v7 = (219).constructor;

    const v8 = new v7();

    const v10 = new Int16Array();

    v10[178];

    const t9 = 63;

    t9[52] = 63;

    new Int16Array(v8, v7);

    function F15(a17) {

        if (!new.target) { throw 'must be called with new'; }

    }

    new F15();

    new Uint32Array();

    with (/\11/msgiy) {

    }

    Uint8Array.prototype = Uint8Array;

    new Uint8Array();

    new Uint16Array();

    new Int32Array();

    Uint8Array.bind();

    const v30 = new Set();

    const v31 = v30.clear();

    for (const v32 of "execution") {

        v32.search();

        gc("async");

    }

    function f37(a38, a39, a40) {

        const v44 = {

            [a38](a42, a43) {

            },

        };

        return f0;

    }

    f37(Symbol, f0, a1);

    %OptimizeFunctionOnNextCall(f37);

    function F46(a48, a49) {

        if (!new.target) { throw 'must be called with new'; }

        function f50() {

            return f50;

        }

        function f51() {

            return f50;

        }

        function f52() {

            return a49;

        }

        %OptimizeMaglevOnNextCall(f52);

        const v53 = new Uint32Array();

        const v54 = v53.fill;

        try { v54.call(); } catch (e) {}

        class C56 {

        }

    }

    new F46();

    using v58 = v5;

    class C59 {

    }

    return v31;

}

const v61 = f0(f0());

%OptimizeFunctionOnNextCall(f0);

f0(v61);