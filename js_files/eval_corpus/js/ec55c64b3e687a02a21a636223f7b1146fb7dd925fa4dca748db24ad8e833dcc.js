
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Array(1024);

class C6 extends Array {

    constructor(a8, a9) {

        super(1024);

        let v10;

        try { v10 = new a9(-8, a8, Array, -41439); } catch (e) {}

        function f11(a12) {

            function f14(a15) {

                !a15;

                Math.sinh(-41439);

                a15 >>> ~2;

            }

            this.onmessage = f14;

            [-1000.0,-710994.1115770668,0.994718994976849,-1000000000.0,1000.0,1.2848963895272176e+308];

            [842811.8186693464,1.2312728600123978e+308,0.0,-4.495825793078244e+307,0.8537182228215667,-891.1572939639863,-1000000000000.0,NaN,5.0,-1.0];

            [2.0,0.07475639926343025,-1000000000.0,-1.7976931348623157e+308,-1.7976931348623157e+308,-5.966135639034313,4.0];

        }

        const v27 = [v10];

        const v31 = {

            arguments: v27,

            e: 1024,

            [v10]: C6,

            h: v2,

            b: 9007199254740990,

            __proto__: v27,

            type: "function",

            set a(a29) {

                ("function").length;

                super.length /= v10;

            },

            a: 9007199254740990,

        };

        new Worker(f11, v31);

    }

}

new C6(-8, 1024);

new C6(1024, v2);

function F35(a37, a38) {

    if (!new.target) { throw 'must be called with new'; }

}