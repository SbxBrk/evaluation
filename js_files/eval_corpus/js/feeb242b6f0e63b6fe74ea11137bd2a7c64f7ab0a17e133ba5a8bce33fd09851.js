
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-866.5365483041263,-927648.0208611593,0.9400283206420537,979.3197293278047,-2.220446049250313e-16,0.05401066925910969,0.036206634420594574,-4.106087757123363e+307,-277665.259557349,-3.0];

const v2 = constructor();

const v3 = v2.Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

v9.set(v0);

function f11() {

    return v2;

}

function f12() {

    const v14 = new Int8Array(v9);

    const v15 = new Int8Array(v14);

    return v15;

}

Object.defineProperty(f11, Symbol.species, { writable: true, configurable: true, value: f12 });

v9.constructor = f11;

v9.slice(v9, v2);