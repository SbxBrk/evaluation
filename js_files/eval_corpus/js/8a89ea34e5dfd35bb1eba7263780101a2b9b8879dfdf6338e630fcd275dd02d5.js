
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2 = Uint8Array[3034];
FuzzerInjectionPoint(2);
v2 = 10;
FuzzerInjectionPoint(3);
const v3 = [0.6405319602933918,NaN,-535055.9386198472,0.7714972101244434];
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (const v6 of v3) {
FuzzerInjectionPoint(6);
        eval("");
FuzzerInjectionPoint(7);
        const v10 = [,v6];
FuzzerInjectionPoint(8);
        v10[1] = v2;
FuzzerInjectionPoint(9);
        let v11 = v10[1];
FuzzerInjectionPoint(10);
        v11--;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f4();
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(v13);
FuzzerInjectionPoint(17);
v13();
FuzzerInjectionPoint(18);