
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = [-738502.6814787609,887.4680914241505,1.4796078960721375e+308,-2.0];

let v1 = undefined;

const v2 = [NaN,-486.9118231741345,2.0,-Infinity,Infinity,-962.3148665893455,-1.2761379022958705e+308];

const v3 = [-Infinity,-1.0,0.14386142607295938];

function f4() {

    [v0,v1] = v2;

    return v1;

}

v3[Symbol.toPrimitive] = f4;

const v10 = constructor().Float16Array;

const v15 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v16 = new Int8Array(v15);

function f17() {

    return v16;

}

Float32Array[0] = v3;

const v19 = new v10(Float32Array);

function f20() {

    return f4;

}

Object.defineProperty(f20, Symbol.species, { enumerable: true, value: f17 });

Object.defineProperty(v19, "constructor", { enumerable: true, value: f20 });

v19.slice();