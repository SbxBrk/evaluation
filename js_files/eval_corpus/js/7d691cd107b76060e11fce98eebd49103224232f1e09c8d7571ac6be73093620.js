
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = Symbol.toPrimitive;

function f6(a7, a8, a9) {

    a9 ?? a9;

    const v11 = a7 ?? a7;

    v11 ?? v11;

    a9 ?? a9;

    function f14() {

        const v21 = {

            m(a16, a17) {

                try {

                    super.o();

                } catch(e19) {

                    e19.stack;

                }

            },

        };

        v21.m();

        return v21;

    }

    f14();

    const v24 = BigUint64Array[185];

    new Date();

    const v32 = {

        p(a29, a30) {

            let v31 = new WebAssembly.Global({ value: "f64", mutable: false }, 4.319357700079234e+307);

            return v31;

        },

    };

    v32["p"]().type();

    delete v2[-2];

    ~v24;

    function f39(a40, a41, a42) {

        WeakSet(a40, a8);

        const v45 = { ...f39 };

    }

    try { f39(); } catch (e) {}

    try { f39(); } catch (e) {}

    const v48 = a7 % a7;

    let v49 = 1024;

    v49++;

    Uint16Array.length;

    function f53(a54) {

        return v49;

    }

    Uint8ClampedArray !== f53;

    class C57 {

        [257];

    }

    const v61 = {

        [a7](a59, a60) {

        },

    };

    v61.undefined(v48);

}

f6();

f6();

%OptimizeFunctionOnNextCall(f6);

f6();