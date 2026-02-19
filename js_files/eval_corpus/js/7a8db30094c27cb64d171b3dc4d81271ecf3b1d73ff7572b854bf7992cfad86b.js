
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v5 = v4.pop();
FuzzerInjectionPoint(4);
    const v8 = new Proxy(v4, {});
FuzzerInjectionPoint(5);
    v8[1] = v8;
FuzzerInjectionPoint(6);
    const v9 = v8.slice(4294967296);
FuzzerInjectionPoint(7);
    v9[0] = v5;
FuzzerInjectionPoint(8);
    v9.push(1997678962n);
FuzzerInjectionPoint(9);
    return v8;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
const v12 = f2();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v12);
FuzzerInjectionPoint(15);