
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    return f0;

}

const v5 = new Int8Array(13);

const v6 = [6.986102478352743e+306,-5.551858507514538,0.6195010183987569,875509.2266114573,0.5968858926905297,-4.707830681530497e+307];

for (const v7 in v5) {

    Object.defineProperty(v6, v7, { enumerable: true, get: SuppressedError, set: f0 });

    v6.indexOf(Float64Array, 13);

}