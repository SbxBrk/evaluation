
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = -Infinity;

class C3 {

    constructor(a5) {

        function f6() {

            function f8(a9) {

                try { a5(); } catch (e) {}

            }

            this.onmessage = f8;

            [-5.0,-333969.703537571,-1000000000000.0,0.17170040326518432];

            [0.0,0.975720022368676,1.2148502397210656e+307];

            [1.7185904069873662e+308,1e-15];

        }

        [];

        const v17 = { type: "function" };

        v17.flushDenormals = C3;

        new Worker(f6, v17);

    }

}

const v19 = new C3(C3);

const v20 = new C3("EPSILON");

new C3();

function f22(a23, a24) {

    const v36 = {

        d: a23,

        p(a26, a27) {

            function F28(a30, a31, a32) {

                if (!new.target) { throw 'must be called with new'; }

                this.e = a26;

            }

            const v33 = new F28(v0, v19, a23);

            new F28(v19, a24, v33);

            new F28(v20, v20);

            return 7;

        },

    };

    return v36;

}

f22(C3);

f22(v19);

[20145,536870912,512,10];

[1024,-1666334808,-14,-9007199254740991];

[-17749,512];

class C42 {

}