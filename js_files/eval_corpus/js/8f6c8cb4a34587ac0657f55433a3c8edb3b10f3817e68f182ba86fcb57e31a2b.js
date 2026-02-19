
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(256);
FuzzerInjectionPoint(2);
const v5 = new Uint32Array(3127);
FuzzerInjectionPoint(3);
const v8 = new BigInt64Array(2455);
FuzzerInjectionPoint(4);
function f9() {
FuzzerInjectionPoint(5);
    return v5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f10(a11, a12, a13, a14) {
FuzzerInjectionPoint(8);
    const v25 = {

        get g() {
FuzzerInjectionPoint(10);
            const v19 = 3 || 3;
FuzzerInjectionPoint(11);
            !this;
FuzzerInjectionPoint(12);
            Math.sqrt(Uint32Array);
FuzzerInjectionPoint(13);
            6 >>> 3;
FuzzerInjectionPoint(14);
            Math.log(6);
FuzzerInjectionPoint(15);
            return v19 || v19;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    return v25;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
let v26 = f10(256, 256, v8, v5);
FuzzerInjectionPoint(21);
f10(2455, 3127, BigInt64Array, v26);
FuzzerInjectionPoint(22);
f10(3127, 256, f10, 2455);
FuzzerInjectionPoint(23);
const v29 = f9();
FuzzerInjectionPoint(24);
%PrepareFunctionForOptimization(f9);
FuzzerInjectionPoint(25);
f9();
FuzzerInjectionPoint(26);
const v31 = f9();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(28);
let v32 = f9();
FuzzerInjectionPoint(29);
[v26,v32,...BigInt64Array] = v29;
FuzzerInjectionPoint(30);
new Uint32Array(v31, 2455, v32);
FuzzerInjectionPoint(31);
new Date();