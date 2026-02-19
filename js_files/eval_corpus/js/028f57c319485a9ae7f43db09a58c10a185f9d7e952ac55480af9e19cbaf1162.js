
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /9/sgi;

function F2(a4, a5) {

    if (!new.target) { throw 'must be called with new'; }

    a5.d = a5;

}

new F2(5, v0);

function F7() {

    if (!new.target) { throw 'must be called with new'; }

}

const v9 = [1935898983];

function f10(a11, a12) {

    a11.split(v0);

    F7[v9] = a12;

    return a11;

}

v9[Symbol.toPrimitive] = f10;

const v16 = [v9];

try { v16.toString(); } catch (e) {}