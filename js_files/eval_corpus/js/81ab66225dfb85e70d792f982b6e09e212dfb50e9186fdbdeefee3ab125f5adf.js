
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    function f2(a3, a4, a5, a6) {

    }

    const v7 = { 2027: "512" };

    const v13 = {

        [-4.671966345529839e+307](a10) {

            return -4.671966345529839e+307;

        },

        __proto__: -4.671966345529839e+307,

        set c(a12) {

        },

    };

    return v13;

}

const v14 = f1();

const v15 = f1();

class C16 {

    9 = v14;

    [f1] = v15;

}

const v17 = new C16();

function f18(a19, a20) {

    function f22(a23) {

        f1();

        f1();

        %OptimizeFunctionOnNextCall(f1);

        f1(f1);

    }

    this.onmessage = f22;

    this[1329] = this;

}

const v29 = [v17];

new Worker(f18, { arguments: v29, type: "function" });