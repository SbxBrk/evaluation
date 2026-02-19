
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v1 = [1935898983];

function f2(a3, a4) {

    const v5 = a3.trimRight;

    try { new v5(); } catch (e) {}

    const v8 = Symbol.dispose;

    const v10 = {

        [v8]() {

        },

    };

    using v11 = v10;

    const v12 = /[MD(?:a+)+]/mud;

    v12.lastIndex = v12;

    f0[v1] = a4;

}

v1[Symbol.toPrimitive] = f2;

const v15 = [v1];

try { v15.toString(); } catch (e) {}