
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {

    let v4 = WebAssembly.JSTag;

    let v5;

    try { v5 = v4(a1); } catch (e) {}

    v4.type();

    function f7() {

        return v4;

    }

    return v5;

}

const v8 = f0();

f0();

%OptimizeFunctionOnNextCall(f0);

f0(v8, f0, v8);