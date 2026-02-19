
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
(-2147483647n).__defineSetter__;
FuzzerInjectionPoint(2);
for (let i3 = 0;

    i3 < 4;

    (() => {
FuzzerInjectionPoint(5);
        const v7 = i3++;
FuzzerInjectionPoint(6);
        v7 >>> v7;
FuzzerInjectionPoint(7);
    })()) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v12 = new Uint32Array(3127);
FuzzerInjectionPoint(10);
function f14() {
FuzzerInjectionPoint(11);
    return v12;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
let v15 = undefined;
FuzzerInjectionPoint(14);
[v15,f14,...BigInt64Array] = f14();
FuzzerInjectionPoint(15);
const v21 = new ArrayBuffer(5, { maxByteLength: 5 });
FuzzerInjectionPoint(16);
const v23 = new Float32Array(v21);
FuzzerInjectionPoint(17);
v23.indexOf();