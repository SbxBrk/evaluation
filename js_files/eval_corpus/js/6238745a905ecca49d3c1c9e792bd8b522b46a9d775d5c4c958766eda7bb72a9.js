
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];

function f7(a8, a9, a10) {

    function f12(a13) {

    }

    function f14(a15, a16) {

        function f17() {

            const v25 = {

                m(a19, a20, a21) {

                },

                p(a23, a24) {

                },

            };

            v25["p"]();

            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 82, { writable: true, enumerable: true, value: 247 });

        }

        f17();

        f17();

        const v34 = /\u{12345}\u{23456}/dvi;

        function f35(a36, a37) {

            %OptimizeFunctionOnNextCall(f17);

            f17();

        }

        v34.toString = f35;

        class C39 extends Set {

            p(a41, a42) {

                --C39;

            }

            [v34] = v34;

        }

    }

    f14();

    this.onmessage = f12;

}

const v53 = {

    n(a49, a50, a51, a52) {

        return 5;

    },

    type: "function",

};

new Worker(f7, { type: "function" });