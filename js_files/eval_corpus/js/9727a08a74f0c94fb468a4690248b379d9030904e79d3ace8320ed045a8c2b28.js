
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {

    if (!new.target) { throw 'must be called with new'; }

    const v3 = /(\2)(\1)+/ug;

    function f5(a6, a7, a8) {

        return a7;

    }

    ("function").anchor(F0).replace(v3, f5);

    this.d = -2;

    this.g = -2;

}

new F0();