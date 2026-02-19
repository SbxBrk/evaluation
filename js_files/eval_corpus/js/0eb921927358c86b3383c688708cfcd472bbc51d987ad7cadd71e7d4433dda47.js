
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {

    const v3 = this.Float16Array;

    const v4 = new v3();

    Object.defineProperty(v4, "f", { configurable: true, enumerable: true, value: v3 });

    return v4.f;

}

f0(f0);

f0(f0);

%OptimizeFunctionOnNextCall(f0);

f0();