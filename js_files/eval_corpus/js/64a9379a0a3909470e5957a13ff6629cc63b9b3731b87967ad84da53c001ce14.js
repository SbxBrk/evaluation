
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    const v4 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(3);
    const v7 = new Proxy(v4, {});
FuzzerInjectionPoint(4);
    const v8 = v7.slice(4294967296);
FuzzerInjectionPoint(5);
    v8.findLast;
FuzzerInjectionPoint(6);
    v8.push(Uint8Array);
FuzzerInjectionPoint(7);
    v8.push();
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(Uint8Array);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);