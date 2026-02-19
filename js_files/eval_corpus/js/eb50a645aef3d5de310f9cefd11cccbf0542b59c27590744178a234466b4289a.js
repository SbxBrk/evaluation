
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [6.606731034276923e+307,-297.00799788112647,-5.945119056707171,63093.014853937784,1000000.0];
FuzzerInjectionPoint(2);
const v3 = Uint8ClampedArray.from(v0 + v0);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    a6--;
FuzzerInjectionPoint(5);
    const v9 = a6 & a6;
FuzzerInjectionPoint(6);
    const v10 = { 119: v9 };
FuzzerInjectionPoint(7);
    return Uint8ClampedArray;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v11 = f4();
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4(v3, v11, v0);
FuzzerInjectionPoint(13);