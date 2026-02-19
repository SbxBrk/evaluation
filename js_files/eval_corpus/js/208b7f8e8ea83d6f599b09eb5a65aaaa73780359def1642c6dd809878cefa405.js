
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3) {

    if (!new.target) { throw 'must be called with new'; }

}

const v4 = new F0(F0, F0);

function f5(a6) {

    function f7(a8) {

        const v11 = d8.test.FastCAPI;

        const v12 = new v11();

        const v13 = v12.overloaded_add_all_32bit_int_no_sig(f7, v12, v11, f7, a8);

        v13 === v13;

        v4 >>> v13;

        return f5;

    }

    try { f7(a6); } catch (e) {}

    f7();

    return v4;

}

f5(f5(v4));

%OptimizeFunctionOnNextCall(f5);

f5();