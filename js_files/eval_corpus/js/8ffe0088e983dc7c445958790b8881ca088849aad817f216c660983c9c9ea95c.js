
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(3);

new Uint16Array(64);

this.WebAssembly.instantiate(v2);

const v24 = {

    toString(a10, a11, a12, a13) {

        function f14(a15, a16, a17, a18) {

            const t1 = ({ ...this }).testRunner.quit;

            t1();

        }

        f14();

    },

};

v24.toString();