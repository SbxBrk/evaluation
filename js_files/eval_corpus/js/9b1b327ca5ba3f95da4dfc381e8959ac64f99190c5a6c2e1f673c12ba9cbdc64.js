
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint16Array(2557);

function F3() {

    if (!new.target) { throw 'must be called with new'; }

    function f5() {

        return this;

    }

    const t6 = f5().Float16Array;

    new t6(v2);

}

new F3();