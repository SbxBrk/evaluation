
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [4];

const v4 = this.WebAssembly.Suspending;

const v5 = new v4(Uint8ClampedArray);

function f6(a7, a8) {

    return a7;

}

function f9(a10, a11, a12) {

    try { a11(); } catch (e) {}

    function f14() {

        return a12;

    }

    try { this.o(f14, v0, v5); } catch (e) {}

    return Uint8ClampedArray;

}

f9(f6, f9);

%OptimizeFunctionOnNextCall(f9);

f9(this, v4, this);