
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    class C3 {

    }

    for (let i = 0; i < 5; i++) {

        function F4() {

            if (!new.target) { throw 'must be called with new'; }

            for (let i = 0; i < 5; i++) {

            }

        }

        /Ka\Bb/udiy;

        for (let i8 = 0;

            (() => {

                const v10 = i8 < 9;

                Object.defineProperty(C3, "f", { writable: true, configurable: true, value: i8 });

                new F4();

                return v10;

            })();

            i8++) {

        }

    }

}

new Worker(f0, { type: "function" });

function f19(a20, a21, a22) {

}

new Worker(f19, { type: "function" });