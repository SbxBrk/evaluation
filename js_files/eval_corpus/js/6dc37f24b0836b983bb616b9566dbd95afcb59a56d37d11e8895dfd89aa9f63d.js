
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

function f1(a2, a3) {

    const v9 = {

        valueOf(a5, a6) {

            /\ud808\udf45*/musiy;

            const t0 = /[^123]+/muds;

            t0[5] ^= a2;

            return this;

        },

    };

    return v9;

}

const v32 = {

    toString(a12, a13, a14, a15) {

        try { this.toString(f1, a15, a15, C0); } catch (e) {}

        function f17(a18, a19, a20, a21) {

            const v22 = [-225867.51840773143,-383690.18876909756,0.0,-305.93887023942807,Infinity,-4.703174283849844e+307,-425064.2530632904,Infinity,-903.8478512334274];

            function f23(a24) {

                return v22;

            }

            const v25 = f1(-4096, f1);

            v22 ^ v25;

            const v28 = ({ ...this }).testRunner;

            function f29() {

                return v25;

            }

            v28.quit();

            return a14;

        }

        f17();

        return -4096;

    },

};

v32.toString();