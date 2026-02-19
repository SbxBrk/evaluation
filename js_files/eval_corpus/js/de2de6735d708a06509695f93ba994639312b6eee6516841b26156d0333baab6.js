
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [];
FuzzerInjectionPoint(2);
const v7 = [];
FuzzerInjectionPoint(3);
const v8 = [];
FuzzerInjectionPoint(4);
function f9(a10, a11) {
FuzzerInjectionPoint(5);
    const v22 = {

        __proto__: v6,

        h: -9.535257464861452,

        get b() {
FuzzerInjectionPoint(9);
            v7[a10] *= 1000000000.0;
FuzzerInjectionPoint(10);
            new Uint16Array(1);
FuzzerInjectionPoint(11);
            new Float32Array(8);
FuzzerInjectionPoint(12);
            new Int8Array(128);
FuzzerInjectionPoint(13);
            return a10;
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    return v22;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f9(v8, 2147483647);
FuzzerInjectionPoint(19);
f9();
FuzzerInjectionPoint(20);
f9(-1, 2147483647);
FuzzerInjectionPoint(21);
function f30() {
FuzzerInjectionPoint(22);
    for (let v31 = 0; v31 < 5; v31++) {
FuzzerInjectionPoint(23);
        v31 * -1;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return f30;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f30();
FuzzerInjectionPoint(28);
const v34 = f30();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(v34);
FuzzerInjectionPoint(30);
v34();