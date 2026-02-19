
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    function F3(a5, a6, a7, a8) {

        if (!new.target) { throw 'must be called with new'; }

        ("undefined").fromCharCode(1, 4294967296, F3);

    }

    d8.dom = d8;

    const t6 = d8.test.FastCAPI;

    const v15 = new t6();

    try { v15.add_all_overload(); } catch (e) {}

    return F3;

}

f0(f0);

gc();

f0();

const v21 = {};

%OptimizeFunctionOnNextCall(f0);

f0();