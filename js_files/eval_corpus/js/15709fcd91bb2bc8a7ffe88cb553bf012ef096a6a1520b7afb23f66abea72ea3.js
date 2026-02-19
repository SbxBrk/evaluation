
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [10];
FuzzerInjectionPoint(2);
const v1 = [-1000000.0];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    a5--;
FuzzerInjectionPoint(5);
    const v7 = a5 >> a5;
FuzzerInjectionPoint(6);
    let v8 = v7 >>> v7;
FuzzerInjectionPoint(7);
    v8--;
FuzzerInjectionPoint(8);
    const v10 = { h: v1, ...v0, c: a5 };
FuzzerInjectionPoint(9);
    v10.c;
FuzzerInjectionPoint(10);
    const v12 = v10[1];
FuzzerInjectionPoint(11);
    v12 ?? v12;
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v14 = f2();
FuzzerInjectionPoint(15);
f2(v14, v14, v14);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);