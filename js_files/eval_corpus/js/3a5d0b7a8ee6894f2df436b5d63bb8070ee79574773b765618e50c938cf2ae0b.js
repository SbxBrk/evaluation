
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {

    return Date;

}

const v2 = [1935898983];

function f3(a4, a5) {

    const v6 = a4.b;

    try { new v6(); } catch (e) {}

    const v9 = Symbol.dispose;

    const v15 = {

        [Date](a11, a12, a13) {

        },

        [v9]() {

        },

    };

    using v16 = v15;

    const v17 = /[MD(?:a+)+]/mud;

    v17.lastIndex = v17;

    f1[v2] = a5;

    return a4;

}

v2[Symbol.toPrimitive] = f3;

const v20 = [v2];

try { v20.toString(); } catch (e) {}