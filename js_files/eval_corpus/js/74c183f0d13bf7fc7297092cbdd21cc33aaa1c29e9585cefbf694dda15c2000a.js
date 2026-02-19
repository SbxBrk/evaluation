
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new F1();
FuzzerInjectionPoint(5);
new F1();
FuzzerInjectionPoint(6);
([-9007199254740990,2011,-43565,62615,2]).fill();
FuzzerInjectionPoint(7);
[1024];
FuzzerInjectionPoint(8);
function f10(a11, a12) {
FuzzerInjectionPoint(9);
    return 4096;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f10();
FuzzerInjectionPoint(12);
function f14() {
FuzzerInjectionPoint(13);
    return {};
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
let v16 = f14();
FuzzerInjectionPoint(16);
Object.defineProperty(v16, "toString", { writable: true, configurable: true, enumerable: true, value: f10 });
FuzzerInjectionPoint(17);
Float32Array.g = Float32Array;
FuzzerInjectionPoint(18);
function f18() {
FuzzerInjectionPoint(19);
    -163530867 * -163530867;
FuzzerInjectionPoint(20);
    const v21 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(21);
    v21[0];
FuzzerInjectionPoint(22);
    v21 | v21;
FuzzerInjectionPoint(23);
    for (let v24 = 0; v24 < 5; v24++) {
FuzzerInjectionPoint(24);
        v24 >>> v24;
FuzzerInjectionPoint(25);
        v24 + v24;
FuzzerInjectionPoint(26);
        v24 - v24;
FuzzerInjectionPoint(27);
        const v28 = v21[v24];
FuzzerInjectionPoint(28);
        v16--;
FuzzerInjectionPoint(29);
        v28[0];
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    const v32 = new Uint8ClampedArray(Float32Array, Uint8ClampedArray);
FuzzerInjectionPoint(32);
    v32[1] = v32;
FuzzerInjectionPoint(33);
    v32[2];
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f18();
FuzzerInjectionPoint(36);
f18();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(38);
f18();
FuzzerInjectionPoint(39);