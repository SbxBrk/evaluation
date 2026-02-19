
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

function f4(a5, a6) {

    using v7 = a5;

    return f4;

}

Object.defineProperty(F0, "valueOf", { writable: true, configurable: true, enumerable: true, value: f4 });

F0 | 3;