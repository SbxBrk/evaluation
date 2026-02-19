
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

}

function F2() {

    if (!new.target) { throw 'must be called with new'; }

}

let v4 = 0;

while (v4 < 30271) {

    F2 | F0;

    v4++;

}