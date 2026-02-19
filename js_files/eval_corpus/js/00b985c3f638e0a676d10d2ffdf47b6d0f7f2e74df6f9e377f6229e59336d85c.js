
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
BigUint64Array % Uint8ClampedArray;
FuzzerInjectionPoint(2);
1143125127n ?? 1143125127n;
FuzzerInjectionPoint(3);
function f11() {
FuzzerInjectionPoint(4);
    const v12 = [536870912,4];
FuzzerInjectionPoint(5);
    v12.constructor = f11;
FuzzerInjectionPoint(6);
    v12.flat()[1];
FuzzerInjectionPoint(7);
    const t5 = 3842;
FuzzerInjectionPoint(8);
    t5[806278020] = v12;
FuzzerInjectionPoint(9);
    const v18 = new ArrayBuffer(9, {});
FuzzerInjectionPoint(10);
    new DataView(v18);
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f11();
FuzzerInjectionPoint(13);
const v22 = f11();
FuzzerInjectionPoint(14);
v22 || v22;
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(16);
const v27 = new Date();
FuzzerInjectionPoint(17);
v27.setUTCHours(8, Int16Array);
FuzzerInjectionPoint(18);
!f11();
FuzzerInjectionPoint(19);