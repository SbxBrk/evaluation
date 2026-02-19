
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array.fromAsync(Array, Array, Array, Array);

function f3(a4, a5, a6) {

    const v7 = `

        v7.replace(/O\u{12345}(?<a>.)?/msgi);

    `;

    return eval(v7);

}

const v14 = { type: "function" };

const v15 = new Worker(f3, v14);

v15.getMessage(v14, f3, v15);

const v17 = v1.constructor;

const v18 = v17.reject();

const v34 = {

    toString(a20, a21, a22, a23) {

        function f24(a25, a26, a27, a28) {

            return ({ ...this, maxByteLength: 0 }).testRunner.quit();

        }

        f24(a20, a23, v17, undefined);

        return a20;

    },

};

try { v34.toString(v14, v18); } catch (e) {}