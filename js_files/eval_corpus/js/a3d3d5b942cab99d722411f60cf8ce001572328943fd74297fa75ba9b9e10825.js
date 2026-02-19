
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {

    function F6() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v8 = new F6();

    ++a4;

    const v11 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;

    v8.__proto__;

    for (let i14 = 0;

        (() => {

            const v16 = i14 < 9;

            v16 && v16;

            return v16;

        })();

        (() => {

            let v19 = i14++;

            v19++;

        })()) {

        v11.multiline;

        const t18 = "toString";

        t18.length = i14;

    }

    const v26 = {

        [-4294967295](a24) {

        },

        get b() {

            return -4294967295;

        },

        [-3]: v11,

        [Date]: "1073741824",

    };

    v26.b = v26;

    Symbol.isConcatSpreadable = Symbol;

    const v28 = Symbol.dispose;

    v28.description;

    const v31 = {

        [v28]() {

        },

    };

    using v32 = v31;

    class C33 {

    }

    class C34 {

    }

    return f3;

}

const v35 = f3(-3);

f3();

%OptimizeFunctionOnNextCall(f3);

f3(v35);