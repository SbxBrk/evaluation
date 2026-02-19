
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v4 = {

        [v2]() {

        },

    };

    const v5 = [2.220446049250313e-16,-1.0];

    function f7(a8, a9, a10) {

        try { v5.find(a9); } catch (e) {}

        v5.g = Uint8Array;

        return a10;

    }

    %OptimizeFunctionOnNextCall(f7);

    f7();

    let v13 = Symbol.toStringTag;

    function f14() {

        const v15 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];

        for (let i = 0; i < 5; i++) {

            v13 = Symbol;

            v15[8] |= 0;

        }

        return v15;

    }

    f14();

    f14();

    using v19 = v4;

    return v4;

}

f0();

f0();

%OptimizeMaglevOnNextCall(f0);

f0();