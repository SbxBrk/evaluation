
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {

    function f3(a4, a5, a6, a7) {

    }

    const v10 = {

        b: 536870888,

        set d(a9) {

        },

        f: 536870888,

        4147777986: f3,

        2027: "512",

    };

    const v15 = new Int16Array(222, 255, 3695);

    v15.constructor;

    return {};

}

const v18 = f2();

const v19 = f2();

class C20 {

    9 = v18;

    [f2] = v19;

}

const v21 = new C20();

function f22(a23, a24) {

    function f26() {

        const v29 = new Uint16Array(Uint8ClampedArray, Set);

        class C30 extends Uint8ClampedArray {

            constructor(a32, a33) {

                super(v29);

                function f34() {

                    return f34;

                }

            }

        }

        new C30(Uint8ClampedArray, f26);

        return f26;

    }

    const v36 = f26();

    f26();

    const v38 = /\u{12345}\u{23456}/dvi;

    function f39(a40, a41) {

        %OptimizeFunctionOnNextCall(v36);

        return a40;

    }

    v38.toString = f39;

    class C42 extends Set {

        [v38] = v38;

    }

    function f44(a45) {

        function f46() {

        }

        function F47() {

            if (!new.target) { throw 'must be called with new'; }

        }

        function f49(a50) {

            const v53 = {

                [F47](a52) {

                },

            };

            return v53;

        }

        f2();

        f2();

        %OptimizeFunctionOnNextCall(f2);

        try {

            Promise(Promise);

        } catch(e58) {

        }

        f2(f2);

    }

    this.onmessage = f44;

    this[1329] = this;

}

const v62 = [v21];

new Worker(f22, { arguments: v62, type: "function" });