
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    using v3 = {};

    class C4 {

    }

    with (Symbol) {

        (typeof C4).split(v3);

    }

    return f0;

}

f0();