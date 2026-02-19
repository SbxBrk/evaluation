
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1 = 10;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    let v4 = -1;
FuzzerInjectionPoint(4);
    v4--;
FuzzerInjectionPoint(5);
    const v6 = v1++;
FuzzerInjectionPoint(6);
    let v8 = (v6 + v6) % v4;
FuzzerInjectionPoint(7);
    v8--;
FuzzerInjectionPoint(8);
    a3 / v8;
FuzzerInjectionPoint(9);
    return v4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2(Int16Array);
FuzzerInjectionPoint(12);
f2(Int16Array);
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);