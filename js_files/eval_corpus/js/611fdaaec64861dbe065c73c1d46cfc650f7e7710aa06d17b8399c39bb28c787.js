
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    const v4 = Date();

    v4[41] = v4;

    function F5() {

        if (!new.target) { throw 'must be called with new'; }

    }

    const v7 = new F5();

    const v9 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;

    function f10() {

        for (let v11 = 0; v11 < 5; v11++) {

        }

        return -4294967295;

    }

    f10();

    f10();

    %OptimizeMaglevOnNextCall(f10);

    f10();

    const v15 = v7.__proto__;

    for (let i17 = 0;

        (() => {

            const v19 = i17 < 9;

            v19 && v19;

            return v19;

        })();

        i17++) {

        v9.multiline;

        const t25 = "toString";

        t25.length = i17;

    }

    const v28 = {

        [-4294967295](a26) {

        },

        get b() {

            return "toString";

        },

    };

    v28.b;

    v28.b = v28;

    Symbol.isConcatSpreadable = Symbol;

    const v31 = Symbol.dispose;

    v31.description;

    Symbol.for();

    const v34 = v31.description;

    Symbol.for(v15).description;

    Symbol.for(v34);

    v31.description;

    const v39 = Symbol.for();

    v39.description;

    Symbol.for();

    v39.description;

    Symbol.for();

    const v45 = {

        [v31]() {

        },

    };

    using v46 = v45;

    class C47 {

    }

    class C48 {

    }

    return v15;

}

f1(f1(-4294967295));

%OptimizeFunctionOnNextCall(f1);

f1(f1);