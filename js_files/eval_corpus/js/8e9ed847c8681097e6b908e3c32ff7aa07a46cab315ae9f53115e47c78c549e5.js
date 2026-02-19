
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = 64;
FuzzerInjectionPoint(2);
t0[7] = 64;
FuzzerInjectionPoint(3);
const v4 = new Map();
FuzzerInjectionPoint(4);
v4 ?? v4;
FuzzerInjectionPoint(5);
(64).buffer;
FuzzerInjectionPoint(6);
5 >>> 5;
FuzzerInjectionPoint(7);
Math.sin();
FuzzerInjectionPoint(8);
new BigUint64Array();
FuzzerInjectionPoint(9);
function f14() {
FuzzerInjectionPoint(10);
    [Float32Array];
FuzzerInjectionPoint(11);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(12);
        const v24 = {};
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(15);
    Math.abs(-5.918996314904348);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f14();
FuzzerInjectionPoint(18);
f14();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f14);
FuzzerInjectionPoint(20);
f14();
FuzzerInjectionPoint(21);