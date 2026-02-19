
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000000000.0;

function f1(a2, a3, a4) {

    const v5 = a3.__proto__;

    v0 &&= a2;

    try { this.createExternalizableTwoByteString(this, this, this); } catch (e) {}

    function f12(a13, a14, a15) {

        function f16() {

            return 2;

        }

        const v17 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];

        try { v17.reduceRight(a15, Uint32Array); } catch (e) {}

        [2,Float64Array,Uint8Array,a15];

        [Uint32Array];

        ([f16,v17,Uint8Array])[1];

        return f16;

    }

    f12();

    f12();

    const v25 = async (a26, a27, a28, a29) => {

        const v32 = {

            set b(a31) {

            },

        };

        const v33 = Uint32Array();

        function f34() {

            return v33;

        }

        return v5;

    };

    return a2;

}

new Worker(f1, { type: "function" });