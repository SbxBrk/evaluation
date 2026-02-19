
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[268435456,-39825];

function f5(a6, a7, a8) {

    function F9(a11, a12) {

        if (!new.target) { throw 'must be called with new'; }

    }

    function f13(a14, a15) {

        function f16(a17, a18, a19) {

            (f16 + a18) + f16;

        }

        f16();

        f16();

        %OptimizeFunctionOnNextCall(f16);

        f16();

        Symbol.dispose;

    }

    Object.defineProperty(F9, "valueOf", { writable: true, configurable: true, enumerable: true, value: f13 });

    for (let i = 0; i < 50; i++) {

        F9 | 3;

    }

}

Worker.d = Worker;

const v33 = new Worker(f5, { type: "function" });

v33.getMessage();