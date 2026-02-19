
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483647,-55985,10,2143885515,9007199254740990,536870887,1073741824,4096];

function f2(a3) {

    const v5 = this.console;

    const v6 = v5.profile(v5, v0, f2, this, f2);

    v6 ?? v6;

    return this;

}

const v8 = f2(v0);

const t8 = v8.SuppressedError.constructor;

t8();

Uint8ClampedArray.message = Uint8ClampedArray;

f2(v8).testRunner.quit();