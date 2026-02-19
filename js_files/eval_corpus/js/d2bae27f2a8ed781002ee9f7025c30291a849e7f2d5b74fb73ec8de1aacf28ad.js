
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F2(a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

}

const v7 = ["cs","cs"];

Reflect.apply(("-16").localeCompare, F2, v7);

const v12 = Array.fromAsync().constructor;

v12.reject(v12, "-16", Reflect, v7);

const v28 = {

    toString(a15, a16, a17, a18) {

        function f19(a20, a21, a22, a23) {

            return ({ ...this }).testRunner.quit();

        }

        f19(v12, a17, v12, a16);

        return a15;

    },

};

v28.toString();