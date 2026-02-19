
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(1.7976931348623157e+308, constructor, 1.7976931348623157e+308, constructor).Float16Array;

const v8 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v9 = new v3(v8);

function f10() {

    function f11(a12, a13) {

        return 1.7976931348623157e+308;

    }

    return f11;

}

function f14(a15) {

    return 1024;

}

Object.defineProperty(v9, Symbol.toPrimitive, { get: f10, set: f14 });

v9[1] = v9;

new Uint8ClampedArray(v9);