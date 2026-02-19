
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1.0,NaN,1000000.0,-1000.0,-2.2250738585072014e-308];

function F1(a3) {

    if (!new.target) { throw 'must be called with new'; }

    function f4(a5, a6) {

        function f7(a8, a9, a10) {

            function f11() {

                function F12() {

                    if (!new.target) { throw 'must be called with new'; }

                    /\11/msgiy;

                }

                new F12();

            }

            f11();

            f11();

        }

        new Worker(f7, { type: "function" });

    }

    this.valueOf = f4;

    this.valueOf();

}

new F1(v0);

new F1();

function F25(a27, a28) {

    if (!new.target) { throw 'must be called with new'; }

    this();

}

function f30() {

}