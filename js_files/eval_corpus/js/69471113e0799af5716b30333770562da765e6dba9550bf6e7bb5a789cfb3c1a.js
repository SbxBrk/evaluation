
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = Symbol.dispose;

    const v5 = {

        [v3]() {

        },

    };

    const v7 = new Int16Array();

    v7[178];

    for (const v10 of "execution") {

        v10.search();

        gc("async");

    }

    function F15(a17, a18) {

        if (!new.target) { throw 'must be called with new'; }

        function f19() {

        }

        return f19;

        function f20() {

            function f21(a22) {

            }

            f21();

        }

        f20();

        f20();

        %OptimizeMaglevOnNextCall(f20);

        f20();

    }

    new F15();

    using v28 = v5;

}

f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0();