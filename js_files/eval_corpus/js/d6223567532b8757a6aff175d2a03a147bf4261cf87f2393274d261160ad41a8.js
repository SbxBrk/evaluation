
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    this.d = 7;

}

const v3 = new F0();

function f4() {

    const v8 = {

        [-4.671966345529839e+307](a7) {

            return -4.671966345529839e+307;

        },

    };

    return v8;

}

const v9 = f4();

const v10 = f4();

class C11 {

    2981 = v3;

    9 = v9;

    [f4] = v10;

}

const v12 = new C11();

function f13(a14, a15) {

    function f17(a18) {

        1e-15 + "268435456";

        let v22 = 3;

        v22++;

        const v25 = new Float64Array(v22);

        v25[1] = v25;

        v25.toSorted();

        f4();

        f4();

        %OptimizeFunctionOnNextCall(f4);

        f4(f4);

        return a15;

    }

    this.onmessage = f17;

    this[1329] = this;

}

const v32 = [v12];

new Worker(f13, { arguments: v32, type: "function" });