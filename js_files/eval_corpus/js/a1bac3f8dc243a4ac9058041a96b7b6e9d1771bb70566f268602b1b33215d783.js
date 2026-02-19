
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,0.11092728968980459,-2.0];
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    a5 ?? a5;
FuzzerInjectionPoint(4);
    let v10;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
    const t0 = "a";
FuzzerInjectionPoint(7);
    v10 = t0(false);
FuzzerInjectionPoint(8);
    } catch (e) {}
FuzzerInjectionPoint(9);
    v10 ?? v10;
FuzzerInjectionPoint(10);
    const v14 = new Float32Array(129);
FuzzerInjectionPoint(11);
    const v15 = v14[58];
FuzzerInjectionPoint(12);
    v15 >>> v15;
FuzzerInjectionPoint(13);
    let v17 = 6;
FuzzerInjectionPoint(14);
    v17--;
FuzzerInjectionPoint(15);
    const v19 = new Uint16Array(v17);
FuzzerInjectionPoint(16);
    v19[3];
FuzzerInjectionPoint(17);
    const v23 = 887817.6743419173 ^ Int32Array;
FuzzerInjectionPoint(18);
    v23 - v23;
FuzzerInjectionPoint(19);
    const v25 = Math.sign();
FuzzerInjectionPoint(20);
    v25 | v25;
FuzzerInjectionPoint(21);
    let v27 = a4 ?? a4;
FuzzerInjectionPoint(22);
    v27--;
FuzzerInjectionPoint(23);
    const v32 = {

        [a4](a30, a31) {
FuzzerInjectionPoint(25);
        },

        b: v0,

        108: Uint16Array,

        e: v25,

    };
FuzzerInjectionPoint(30);
    return v0;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f3();
FuzzerInjectionPoint(33);
f3();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(35);
f3();