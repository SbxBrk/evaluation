
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v1 = /P\u0060*/usgiy;

    function f2() {

        return f2;

    }

    v1.toString = f2;

    ("padStart").replace(v1);

    return v1;

}

function f5() {

    const v7 = f0.call(-4294967295, -4294967295, -4294967295);

    const v8 = { a: -4294967295 };

    v8.a;

    try { v8.call(f5); } catch (e) {}

    -v8.a;

    return v7;

}

f5();

f5();

%OptimizeMaglevOnNextCall(f5);

f5();