
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {

    function f3(a4, a5) {

        a4.apply(a2, a4, a2, f3);

        Object.defineProperty(a2, 4, { writable: true, enumerable: true, set: f3 });

        return f1;

    }

    const v7 = /Aa|bc/mdi;

    v7.test(v7);

    const v9 = v7.__defineSetter__;

    v9 * v9;

    const v13 = new Uint16Array(1100);

    try { Int32Array.apply(Uint16Array, v13); } catch (e) {}

    try { Promise(a2); } catch (e) {}

    new Promise(f3);

    return -1e-15;

}

f1();

f1(-1e-15);

%OptimizeFunctionOnNextCall(f1);

f1();