
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array(49);

const v4 = this.WebAssembly;

v4.validate(v2);

const v7 = Array.fromAsync();

v7.constructor.reject(v7);

const v25 = {

    toString(a11, a12, a13, a14) {

        function f15(a16, a17, a18, a19) {

            return ({ ...this }).testRunner.quit();

        }

        f15(a14, this, v4, a13);

        return a11;

    },

};

try { v25.toString(this, v7); } catch (e) {}