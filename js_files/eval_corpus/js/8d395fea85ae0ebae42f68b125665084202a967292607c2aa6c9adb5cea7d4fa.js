
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(3731);
FuzzerInjectionPoint(2);
const v3 = v2[3034];
FuzzerInjectionPoint(3);
const v4 = [0.6405319602933918,NaN,-535055.9386198472,0.7714972101244434];
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    for (const v7 of v4) {
FuzzerInjectionPoint(6);
        const v8 = [,v7];
FuzzerInjectionPoint(7);
        v8[1] = v3;
FuzzerInjectionPoint(8);
        let v9 = v8[1];
FuzzerInjectionPoint(9);
        v9-- & v9;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v12 = f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(16);
v12();
FuzzerInjectionPoint(17);