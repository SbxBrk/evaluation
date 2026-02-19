
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(64);

const v5 = this.WebAssembly;

try { v5.compile(v3); } catch (e) {}

const v9 = Array.fromAsync().constructor;

const v10 = v9.reject();

v10.then(v10, v3, v9, Array);

const v27 = {

    toString(a13, a14, a15, a16) {

        function f17(a18, a19, a20, a21) {

            ({ ...this }).testRunner.quit();

            return a14;

        }

        f17();

        return Array;

    },

};

v27.toString(v10, v10, 1.0);