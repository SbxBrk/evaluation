
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg.__proto__;

function F2(a4, a5, a6) {

    if (!new.target) { throw 'must be called with new'; }

}

F2.toString().split(v1);