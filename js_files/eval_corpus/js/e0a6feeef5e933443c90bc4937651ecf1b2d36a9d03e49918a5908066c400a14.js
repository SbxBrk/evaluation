
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    function f4() {

        function F5() {

            if (!new.target) { throw 'must be called with new'; }

            /\11/msgiy;

        }

        new F5();

    }

    f4();

    f4();

    function f11(a12, a13) {

        a12 * a12;

    }

    ([-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0]).reduceRight(f11);

    let v19 = "function";

    class C20 {

        #n(a22) {

            v19.#n();

        }

        static [1000.0] = 65535;

        get b() {

            v19 &= this;

        }

    }

}

new Worker(f0, { type: "function" });